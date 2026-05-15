import {defineField, defineType} from 'sanity'

export const article = defineType({
  name: 'article',
  title: 'Artikel',
  type: 'document',
  fields: [
    defineField({
      name: 'article',
      title: 'Judul Artikel',
      placeholder: 'Masukkan Judul Artikel',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: "Slug Artikel",
      type: 'slug',
      options: {
        source: 'article',
        maxLength: 96,
      },
    }),
    defineField({
        name: 'image',
        title: 'Thumbnail Artikel',
        type: 'image',
        options: {
          hotspot: true,
          accept: 'image/*',
        },
    }),
    defineField({
      name: 'content',
      type: 'array',
      title: "Konten Artikel",
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'author',
      title: 'Penulis',
      type: 'reference',
      to: [{type: 'author'}],
    }),
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'reference',
      to: [{type: 'category'}],
    }),
    defineField({
      name: 'date',
      type: 'datetime',
      title: "Tanggal dibuat"
    }),
    defineField({
      name: 'readingTime',
      type: 'number',
      title: "Waktu baca (dalam menit)",
      placeholder: 'Masukkan waktu baca dalam menit',
    }),
  ]
})