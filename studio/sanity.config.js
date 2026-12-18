
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'

const singletonTypes = ['siteSettings']

export default defineConfig({
  name: 'default',
  title: 'Creative Portfolio',

  projectId: '8ivjybd7',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Portfolio Content')
          .items([
            S.documentTypeListItem('project')
              .title('Projects'),

            S.listItem()
              .title('Site Settings')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
              ),
          ]),
    }),

    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    actions: (prev, context) =>
      singletonTypes.includes(context.schemaType)
        ? prev.filter(
            ({ action }) =>
              !['delete', 'duplicate'].includes(action)
          )
        : prev,
  },
})
