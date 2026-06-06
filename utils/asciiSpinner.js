import ora from 'ora'
import chalk from 'chalk'

export function asciiSpinnerStart(text, spinnerType) {
  return ora({
    text: text,
    spinner: spinnerType,
  }).start()
}

export function asciiSpinnerEnd(spinner, text) {
  spinner.succeed(chalk.green(text))
}