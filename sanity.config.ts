import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import { MyLogo } from './components/Icon'

export default defineConfig({
  name: 'default',
  title: 'Teman Isyarat',

  projectId: 'mxxqb8kk',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
  icon: MyLogo,
})
