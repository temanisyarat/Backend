import {defineField, defineType} from 'sanity'

export const category = defineType({
  name: 'category',
  title: 'Kategori Artikel',
  type: 'document',
  fields: [
    defineField({
      name: 'category',
      title: 'Kategori',
      placeholder: 'Masukkan Kategori',
      type: 'string',
    }),
    defineField({
        name: 'slug',
        title: "Slug Kategori",
        type: 'slug',
        options: {
          source: 'category',
          maxLength: 96,
        },
    })
  ]
})