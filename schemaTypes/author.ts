import {defineField, defineType} from 'sanity'

export const author = defineType({
  name: 'author',
  title: 'Penulis Artikel',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nama',
      placeholder: 'Masukkan nama penulis',
      type: 'string',
    }),
    defineField({
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: {
          source: 'name',
          maxLength: 96,
        },
    }),
    defineField({
      name: 'bio',
      title: "Bio Singkat",
      type: 'string',
    }),
    defineField({
        name: 'image',
        title: 'Gambar',
        type: 'image',
        options: {
          hotspot: true,
          accept: 'image/*',
        },
    })
  ],
})