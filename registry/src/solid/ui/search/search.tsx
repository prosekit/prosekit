import type { JSX } from '@solidjs/web'
import { defineSearchStatusHandler, type SearchCommandsExtension, type SearchStatus } from 'prosekit/extensions/search'
import { useEditor, useExtension } from 'prosekit/solid'
import { createEffect, createSignal } from 'solid-js'

import { Button } from '../button/index.ts'

export default function Search(props: { onClose?: VoidFunction }): JSX.Element {
  const [showReplace, setShowReplace] = createSignal(false)
  const toggleReplace = () => setShowReplace((value) => !value)

  const [searchText, setSearchText] = createSignal('')
  const [replaceText, setReplaceText] = createSignal('')
  const [caseSensitive, setCaseSensitive] = createSignal(false)
  const [wholeWord, setWholeWord] = createSignal(false)
  const [regexp, setRegexp] = createSignal(false)
  const [literal, setLiteral] = createSignal(false)

  const [searchStatus, setSearchStatus] = createSignal<SearchStatus>({
    total: 0,
    active: 0,
  })
  const statusHandler = defineSearchStatusHandler(setSearchStatus)
  useExtension(() => statusHandler)

  const editor = useEditor<SearchCommandsExtension>()

  createEffect(
    () => ({
      search: searchText(),
      replace: replaceText(),
      caseSensitive: caseSensitive(),
      wholeWord: wholeWord(),
      regexp: regexp(),
      literal: literal(),
    }),
    (query) => {
      editor().commands.setSearchQuery(query)
    },
  )

  const handleSearchKeyDown = (event: KeyboardEvent) => {
    if (isEnter(event)) {
      event.preventDefault()
      editor().commands.findNext()
    } else if (isShiftEnter(event)) {
      event.preventDefault()
      editor().commands.findPrev()
    }
  }

  const handleReplaceKeyDown = (event: KeyboardEvent) => {
    if (isEnter(event)) {
      event.preventDefault()
      editor().commands.replaceNext()
    } else if (isShiftEnter(event)) {
      event.preventDefault()
      editor().commands.replaceAll()
    }
  }

  return (
    <div class="CSS_SEARCH">
      <Button tooltip="Toggle Replace" onClick={toggleReplace}>
        <span
          data-rotate={showReplace() ? '' : undefined}
          class="CSS_ICON_CHEVRON_RIGHT CSS_TOGGLE_ROTATE"
        />
      </Button>
      <input
        placeholder="Search"
        type="text"
        value={searchText()}
        onInput={(event) => setSearchText(event.currentTarget.value)}
        onKeyDown={handleSearchKeyDown}
        class="CSS_SEARCH_INPUT"
      />
      <div class="CSS_SEARCH_CONTROLLER">
        {searchText()
          ? (
            <span class="CSS_SEARCH_COUNTER">
              {searchStatus().active} / {searchStatus().total}
            </span>
          )
          : null}
        <Button
          tooltip="Previous (Shift Enter)"
          onClick={() => editor().commands.findPrev()}
        >
          <span class="CSS_ICON_ARROW_LEFT" />
        </Button>
        <Button tooltip="Next (Enter)" onClick={() => editor().commands.findNext()}>
          <span class="CSS_ICON_ARROW_RIGHT" />
        </Button>
        <Button tooltip="Close" onClick={() => props.onClose?.()}>
          <span class="CSS_ICON_CLOSE" />
        </Button>
        <Button
          pressed={caseSensitive()}
          tooltip="Case Sensitive"
          onClick={() => setCaseSensitive((value) => !value)}
        >
          <span class="CSS_CASE_SENSITIVE" />
        </Button>
        <Button
          pressed={wholeWord()}
          tooltip="Whole Word"
          onClick={() => setWholeWord((value) => !value)}
        >
          <span class="CSS_ICON_WHOLE_WORD" />
        </Button>
        <Button
          pressed={regexp()}
          tooltip="Regular Expression"
          onClick={() => setRegexp((value) => !value)}
        >
          <span class="CSS_ICON_REGEXP" />
        </Button>
        <Button
          pressed={literal()}
          tooltip="Literal Escape Sequences"
          onClick={() => setLiteral((value) => !value)}
        >
          <span class="CSS_ICON_LITERAL" />
        </Button>
      </div>
      {showReplace() && (
        <input
          placeholder="Replace"
          type="text"
          value={replaceText()}
          onInput={(event) => setReplaceText(event.currentTarget.value)}
          onKeyDown={handleReplaceKeyDown}
          class="CSS_SEARCH_INPUT"
        />
      )}
      {showReplace() && (
        <div class="CSS_SEARCH_CONTROLLER">
          <Button tooltip="Replace (Enter)" onClick={() => editor().commands.replaceNext()}>
            Replace
          </Button>
          <Button
            tooltip="Replace All (Shift Enter)"
            onClick={() => editor().commands.replaceAll()}
          >
            All
          </Button>
        </div>
      )}
    </div>
  )
}

function isEnter(event: KeyboardEvent) {
  return (
    event.key === 'Enter'
    && !event.shiftKey
    && !event.metaKey
    && !event.altKey
    && !event.ctrlKey
    && !event.isComposing
  )
}

function isShiftEnter(event: KeyboardEvent) {
  return (
    event.key === 'Enter'
    && event.shiftKey
    && !event.metaKey
    && !event.altKey
    && !event.ctrlKey
    && !event.isComposing
  )
}
