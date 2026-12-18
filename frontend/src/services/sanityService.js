
import { sanityClient } from '../lib/sanityClient'

export const getSiteSettings = async () => {
  return sanityClient.fetch(`
    *[_type == "siteSettings" && _id == "siteSettings"][0]
  `)
}

export const getProjects = async () => {
  return sanityClient.fetch(`
    *[_type == "project" && !(_id in path("drafts.**"))]
    | order(sortOrder asc) {
      _id,
      title,
      slug,
      category,
      shortDescription,
      description,
      thumbnail,
      gallery,
      videoUrl,
      featured,
      sortOrder
    }
  `)
}

export const getProjectBySlug = async (slug) => {
  return sanityClient.fetch(
    `*[_type == "project" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
      _id,
      title,
      slug,
      category,
      shortDescription,
      description,
      thumbnail,
      gallery,
      videoUrl
    }`,
    { slug }
  )
}
