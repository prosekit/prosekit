import '../../src/tailwind.css'
import './test-style.css'

import { DefaultMap, isHTMLElement } from '@ocavue/utils'
import { formatHTML } from 'diffable-html-snapshot'
import examples from 'prosekit-registry/examples.gen.json'
import type { NodeJSON } from 'prosekit/core'
import { beforeEach, describe, expect, it } from 'vitest'

import { locateEditor } from './editor'
import { unhover } from './mouse'
import { waitForStableElement } from './query'

function getExamples(story: string) {
  const storyData = examples.stories[story as keyof typeof examples.stories]

  if (!storyData) {
    throw new Error(`No examples found for story "${story}"`)
  }

  return storyData.frameworks.map((framework) => ({
    framework,
    story,
    example: framework + '-' + story,
  }))
}

function testSingleStory(
  story: string,
  frameworks: string[] | undefined,
  initialContent: NodeJSON | undefined,
  callback: (options: { framework: string; story: string; example: string }) => void,
) {
  for (const example of getExamples(story)) {
    const shouldSkip = frameworks ? !frameworks.includes(example.framework) : false
    describe.skipIf(shouldSkip)(example.framework + '/' + example.story, () => {
      beforeEach(async () => {
        const screen = await renderExample(example.framework, example.story, initialContent)
        const container: HTMLElement = screen.container
        container.classList.add('prosekit-registry-test-container')
      })
      callback(example)
    })
  }
}

async function renderExample(framework: string, story: string, initialContent?: NodeJSON) {
  if (framework === 'react') {
    const { renderReactExample } = await import('./render-react')
    return await renderReactExample(story, initialContent)
  }

  if (framework === 'vue') {
    const { renderVueExample } = await import('./render-vue')
    return await renderVueExample(story, initialContent)
  }

  if (framework === 'svelte') {
    const { renderSvelteExample } = await import('./render-svelte')
    return await renderSvelteExample(story, initialContent)
  }

  if (framework === 'solid') {
    const { renderSolidExample } = await import('./render-solid')
    return await renderSolidExample(story, initialContent)
  }

  if (framework === 'preact') {
    const { renderPreactExample } = await import('./render-preact')
    return await renderPreactExample(story, initialContent)
  }

  if (framework === 'lit') {
    const { renderLitExample } = await import('./render-lit')
    return await renderLitExample(story, initialContent)
  }

  if (framework === 'vanilla') {
    const { renderVanillaExample } = await import('./render-vanilla')
    return await renderVanillaExample(story)
  }

  throw new Error(`The ${framework} framework is not supported`)
}

interface TestStoryOptions {
  /**
   * The story or stories to test.
   */
  story: string | string[]
  /**
   * Whether to render the story with empty content by passing an empty content
   * to the example.
   *
   * @default false
   */
  emptyContent?: boolean
  /**
   * The initial content to render in the editor. You should only pass one of `emptyContent` or `initialContent`.
   */
  initialContent?: NodeJSON
  /**
   * If provided, only test the story for the given frameworks.
   */
  frameworks?: string[]
}

const EMPTY_CONTENT_JSON: NodeJSON = Object.freeze({
  type: 'doc',
  content: [{ type: 'paragraph', content: [] }],
})

export function testStory(
  options: string | string[] | TestStoryOptions,
  callback: (options: { framework: string; story: string; example: string }) => void,
) {
  const {
    story,
    emptyContent = false,
    initialContent,
    frameworks,
  } = typeof options === 'string' || Array.isArray(options) ? { story: options } : options
  const stories = Array.isArray(story) ? story : [story]

  for (const story of stories) {
    testSingleStory(story, frameworks, emptyContent ? EMPTY_CONTENT_JSON : initialContent, callback)
  }
}

export function testStoryConsistency(
  story: string,
  {
    shouldWaitForEditor = true,
    shouldWaitForShiki = false,
    shouldWaitForImageToLoad = false,
    setup,
  }: {
    shouldWaitForEditor?: boolean
    shouldWaitForShiki?: boolean
    shouldWaitForImageToLoad?: boolean
    setup?: () => Promise<void>
  } = {},
) {
  const examples = getExamples(story)

  const htmlToExamples = new DefaultMap<string, string[]>(() => [])

  for (const example of examples) {
    it(`should render stable HTML for "${example.framework}/${example.story}"`, async () => {
      const html = await getStableHTML({
        framework: example.framework,
        story: example.story,
        shouldWaitForShiki,
        shouldWaitForEditor,
        shouldWaitForImageToLoad,
        setup,
      })
      htmlToExamples.get(html).push(example.example)
    })
  }

  if (examples.length <= 1) {
    return
  }

  it(`should render the same "${story}" story across ${examples.length} frameworks`, () => {
    if (htmlToExamples.size <= 1) {
      return
    }

    const iterator = htmlToExamples.entries()
    const [html1, examples1] = iterator.next().value!
    const [html2, examples2] = iterator.next().value!
    const label1 = examples1.join(', ')
    const label2 = examples2.join(', ')

    let message = `Expected "${label1}" and "${label2}" to render the same HTML.\n`

    const lines1 = html1.split('\n')
    const lines2 = html2.split('\n')
    const size = Math.min(lines1.length, lines2.length)

    for (let i = 0; i < size; i++) {
      const line1 = lines1[i]
      const line2 = lines2[i]
      if (line1 !== line2) {
        message += `The first difference is at line ${i + 1}:\n`
        message += `"${label1}" has:\n`
        message += `${line1.slice(0, 100)}${line1.length > 100 ? '...' : ''}\n`
        message += `"${label2}" has:\n`
        message += `${line2.slice(0, 100)}${line2.length > 100 ? '...' : ''}\n`
        message += `\n`
        break
      }
    }

    expect(html1, message).toEqual(html2)
  })
}

async function getStableHTML({
  framework,
  story,
  shouldWaitForEditor,
  shouldWaitForShiki,
  shouldWaitForImageToLoad,
  setup,
}: {
  framework: string
  story: string
  shouldWaitForEditor: boolean
  shouldWaitForShiki: boolean
  shouldWaitForImageToLoad: boolean
  setup?: () => Promise<void>
}): Promise<string> {
  await unhover()

  const screen = await renderExample(framework, story)

  if (setup) {
    await setup()
  }

  if (shouldWaitForEditor) {
    await expect.element(locateEditor().first()).toBeVisible()
  }
  if (shouldWaitForShiki) {
    await waitForShiki(screen.container)
  }
  if (shouldWaitForImageToLoad) {
    await waitForImageToLoad(screen.container)
  }

  await waitForStableElement(() => screen.container)

  // Clone the container so we don't modify the actual DOM
  const clone = screen.container.cloneNode(true) as Element

  normalizeCloneElementTree(clone)

  return formatHTML(clone.innerHTML)
}

type ElementTransform = {
  matches: (element: Element) => boolean
  apply: (element: Element) => void
}

const cloneElementTransforms: ElementTransform[] = [
  // Remove display: contents divs in the clone, since solid.js v1 needs to
  // insert a div for portals. See
  // https://github.com/prosekit/prosemirror-adapter/blob/2065ef0986b17971b66f901b86aaeb6ad100df63/packages/solid/src/markView/SolidMarkView.tsx#L47
  //
  // Also remove all Lit web components that don't actually contribute to the
  // layout.
  {
    matches: (element) => {
      if (!isHTMLElement(element)) return false
      return element.style.display === 'contents' || element.classList.contains('contents')
    },
    apply: (element) => {
      const parent = element.parentNode
      if (!parent) return

      const children = Array.from(element.childNodes)
      for (const child of children) {
        parent.insertBefore(child, element)
      }
      element.remove()
    },
  },

  // Normalize elements with `display: none`
  {
    matches: (element) => {
      if (!isHTMLElement(element)) return false
      return element.style.display === 'none' || element.classList.contains('hidden')
    },
    apply: (element) => {
      if (!isHTMLElement(element)) {
        return
      }

      // Remove all other styles and keep only display: none
      element.style.cssText = 'display: none'

      // Remove all dataset attributes
      const dataKeys = Object.keys(element.dataset)
      for (const dataKey of dataKeys) {
        delete element.dataset[dataKey]
      }
    },
  },

  // Vue sets <select :value="..."> as an attribute so it will be rendered in the
  // HTML string. We want to remove the value attribute.
  {
    matches: (element) => element.matches('select, input'),
    apply: (element) => element.removeAttribute('value'),
  },

  // Preact v11 skips the value attribute on <option> when the value equals the
  // option text. We add the value attribute back.
  {
    matches: (element) => element.tagName === 'OPTION' && !element.hasAttribute('value'),
    apply: (element) => element.setAttribute('value', (element as HTMLOptionElement).value),
  },

  // Replace "id" attributes
  {
    matches: (element) => !!element.getAttribute('id'),
    apply: (element) => element.setAttribute('id', 'SOME_ID'),
  },

  // Replace "name" attributes
  {
    matches: (element) => {
      const value = element.getAttribute('name')
      return !!value && value.startsWith('id-')
    },
    apply: (element) => element.setAttribute('name', 'SOME_NAME'),
  },

  // Replace "for" attributes in <label> elements
  {
    matches: (element) => element.tagName === 'LABEL' && !!element.getAttribute('for'),
    apply: (element) => element.setAttribute('for', 'SOME_ID'),
  },

  // Replace nanoid value attributes
  {
    matches: (element) => {
      const value = element.getAttribute('value')
      return !!value && /^[\w-]{21}$/.test(value)
    },
    apply: (element) => element.setAttribute('value', 'SOME_NANOID_WITH_LENGTH_21'),
  },

  // Replace data-chunk-id attributes
  {
    matches: (element) => element.tagName.toLowerCase() === 'pm-page-chunk' && element.hasAttribute('data-chunk-id'),
    apply: (element) => element.setAttribute('data-chunk-id', 'SOME_CHUNK_ID'),
  },

  // Remove React suppressHydrationWarning attribute
  {
    matches: (element) => element.hasAttribute('suppresshydrationwarning'),
    apply: (element) => element.removeAttribute('suppresshydrationwarning'),
  },
]

function normalizeCloneElementTree(root: Element) {
  visitElementTree(root, (element) => {
    for (const transform of cloneElementTransforms) {
      if (transform.matches(element)) {
        transform.apply(element)
      }
    }
  })
}

function visitElementTree(root: Element, visitor: (element: Element) => void) {
  const elements = Array.from(root.querySelectorAll('*'))
  for (const element of elements) {
    visitor(element)
  }
}

/**
 * Wait for the shiki highlight to be visible
 */
async function waitForShiki(element: Element) {
  const isShikiReady = (): boolean => {
    return !!element.querySelector('span.shiki')
  }
  await expect.poll(isShikiReady, { timeout: 8000 }).toBe(true)
}

/**
 * Find all images in the element and wait for them to load
 */
async function waitForImageToLoad(element: Element) {
  const areImagesLoaded = (): boolean => {
    const images = Array.from(element.querySelectorAll('img'))
    return images.every((img) => img.complete && img.naturalWidth > 0)
  }

  await expect.poll(areImagesLoaded, { timeout: 8000 }).toBe(true)
}
