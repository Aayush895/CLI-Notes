import { search } from '@inquirer/prompts'
import { readFile, writeFile } from 'node:fs/promises'
import { asciiSpinnerStart, asciiSpinnerEnd } from './asciiSpinner.js'
import 'dotenv/config'

export async function deleteNotes() {
  const fileContents = await readFile(process.env.FILE_PATH, 'utf-8')
  const searchResult = await search({
    message: 'Please provide the title of the note which you want to delete!',
    source: async (input) => {
      if (
        !fileContents ||
        fileContents.trim() == '' ||
        fileContents.length == 0
      ) {
        return [
          {
            name: 'There are no notes present. Please add a note in order to search for it!',
            value: null,
            description: '',
          },
        ]
      }

      const parseFileContents = JSON.parse(fileContents)
      if (!input) {
        return parseFileContents?.map((fileContent) => {
          const parsedFileContent = JSON.parse(fileContent)
          return {
            name: parsedFileContent.notes_title,
            value: parsedFileContent,
            desc: parsedFileContent.notes_desc,
          }
        })
      }

      const filterNote = parseFileContents.filter((fileContent) => {
        const parseFileContent = JSON.parse(fileContent)
        return parseFileContent.notes_title
          .toLowerCase()
          .includes(input.toLowerCase())
      })

      return filterNote?.map((fileContent) => {
        const parsedFileContent = JSON.parse(fileContent)
        return {
          name: parsedFileContent.notes_title,
          value: parsedFileContent,
          desc: parsedFileContent.notes_desc,
        }
      })
    },
  })

  const parsedFileContents = JSON.parse(fileContents)
  const filteredContent = parsedFileContents.filter((fileContent) => {
    const parseFileContent = JSON.parse(fileContent)
    return parseFileContent.notes_title !== searchResult?.notes_title
  })

  const spinner = asciiSpinnerStart(
    'Note is being deleted, please wait!!!',
    'circle',
  )
  const isNotesUpdated = await new Promise((res, rej) => {
    setTimeout(async () => {
      const isFileUpdated = await writeFile(
        process.env.FILE_PATH,
        JSON.stringify(filteredContent),
      )
      if (isFileUpdated == undefined) {
        res(true)
      } else {
        rej(false)
      }
    }, 3000)
  })

  if (isNotesUpdated) {
    asciiSpinnerEnd(spinner, 'Note has been deleted successfully')
  }
}
