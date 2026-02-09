import { defineDocumentType, makeSource } from 'contentlayer2/source-files'

export const Post = defineDocumentType(() => ({
  name: 'Post',
  filePathPattern: `**/*.md`,
  fields: {
    title: { type: 'string', required: true },
    date: { type: 'date', required: true },
  },
  computedFields: {
    url: { type: 'string', resolve: (post) => `/posts/${post._raw.flattenedPath}` },
  },
}))

export const Jobs = defineDocumentType(() => ({
  name: 'Job',
  filePathPattern: `**/*.md`,
  fields: {
    title: { type: 'string', required: true },
    from: { type: 'date', required: true },
    to: { type: 'date', required: true },
  },
  computedFields: {
    url: { type: 'string', resolve: (post) => `/jobs/${post._raw.flattenedPath}` },
  },
}))


export default makeSource({ contentDirPath: 'content', documentTypes: [Post, Jobs] })