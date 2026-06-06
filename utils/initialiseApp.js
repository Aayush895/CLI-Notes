import inquirer from 'inquirer'
import ora from 'ora'
import chalk from 'chalk'
import { asciiSpinnerStart, asciiSpinnerEnd } from './asciiSpinner.js'
import showTitle from './showTitle.js'
import { questionsPrompt } from './questionsPrompt.js'

const prompt = inquirer.createPromptModule()

export async function initialiseApp() {
  const spinner = asciiSpinnerStart(
    'Initialising the application...',
    'bouncingBar',
  )
  let isIntialisationFinished = false
  try {
    const hasAppStarted = await new Promise((resolve, reject) => {
      setTimeout(() => {
        const initialisationFlag = showTitle(isIntialisationFinished)
        if (initialisationFlag) {
          resolve(initialisationFlag)
        } else {
          reject(false)
        }
      }, 3000)
    })

    if (hasAppStarted) {
      asciiSpinnerEnd(spinner, 'Initialisation process is finished!!!')
      while (true) await questionsPrompt(prompt)
    }
  } catch (error) {
    throw new Error(
      error?.message || 'Something went wrong when starting the application',
    )
  }
}
