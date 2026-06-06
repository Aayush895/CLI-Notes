import { search } from '@inquirer/prompts'
import { readFile } from 'node:fs/promises'
import chalk from 'chalk'
import 'dotenv/config'

export async function searchNotes() {
  const searchResult = await search({
    message: 'Please provide the note title...',
    source: async (input) => {
      try {
        const fileContent = await readFile(process.env.FILE_PATH, 'utf-8')
        if (
          !fileContent ||
          fileContent.trim() == '' ||
          fileContent.length == 0
        ) {
          return [
            {
              name: 'There are no notes present. Please add a note in order to search for it!',
              value: null,
              description: '',
            },
          ]
        }
        const parsedFileContent = JSON.parse(fileContent)
        if (!input) {
          return parsedFileContent?.map((fileContent) => {
            const parsedContent = JSON.parse(fileContent)
            return {
              name: parsedContent.notes_title,
              value: parsedContent,
              description: parsedContent.notes_desc,
            }
          })
        }

        const filteredData = parsedFileContent.filter((fileContent) => {
          const parsedContent = JSON.parse(fileContent)
          return parsedContent.notes_title
            .toLowerCase()
            .includes(input.toLowerCase())
        })

        return filteredData?.map((content) => {
          const parsedContent = JSON.parse(content)
          return {
            name: parsedContent.notes_title,
            value: parsedContent,
            description: parsedContent.notes_desc,
          }
        })
      } catch (error) {
        if (error.code == 'ENOENT') {
          return [
            {
              name: 'No notes file found (notes.json). Add a note first.',
              value: null,
              description: 'Create notes.json or run the add-note flow.',
            },
          ]
        }

        throw error
      }
    },
  })
  if (!searchResult) {
    console.log('No note selected / no notes available.')
  } else {
    console.log(chalk.blue.bold(`${searchResult.notes_title}`))
    console.log(chalk.hex('#2A5470').bgWhite(`\n${searchResult.notes_desc}\n`))
  }
}
