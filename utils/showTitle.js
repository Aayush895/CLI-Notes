// Function for generating an ascii title for the application
import figlet from 'figlet'
import chalk from 'chalk'

export default async function showTitle(isIntialisationFinished) {
  let getTitle = await figlet.text('Hello fellow developer, welcome', {
    whitespaceBreak: true,
    width: 200,
    horizontalLayout: 'full',
  })
  isIntialisationFinished = true
  getTitle = chalk.hex('#00ffff').bold(getTitle)
  console.log(getTitle)

  return isIntialisationFinished
}
