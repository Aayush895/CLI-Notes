#! /usr/bin/env node

import { program } from 'commander'
import { initialiseApp } from './utils/initialiseApp.js'

program
  .command('start hacker-notes')
  .description('A notes taking app made for hackers by hackers')
  .action(initialiseApp)

program.parse()
