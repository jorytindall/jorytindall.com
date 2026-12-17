import { groq } from 'next-sanity';
import { MODULE_CONTENT } from './fragments';

export const GET_PORTFOLIO_PROJECT = groq`
    *[_type == 'portfolioProject' && slug.current == $slug][0] {
        _id,
        title,
        "slug": slug.current,
        isPasswordProtected,
        client,
        tools,
        timeline,
        types,
        overview,
        externalLink,
        roles,
        // Link previews: the share image if one is set, else the featured image.
        "shareImageUrl": coalesce(shareImage.asset->url, featuredImage.asset->url),
        featuredImage {
            alternativeText,
            asset
        },
        parentProject-> {
            title,
            "slug": slug.current
        },
        "chapters": *[_type == 'portfolioProject' && parentProject._ref == ^._id] | order(chapterOrder asc, title asc) {
            _id,
            title,
            "slug": slug.current,
            client,
            overview,
            featuredImage {
                alternativeText,
                asset
            },
            galleryImages[] {
                alternativeText,
                caption,
                asset
            }
        },
        moduleContent[]${MODULE_CONTENT}
    }
`;

export const GET_PORTFOLIO_PROJECT_PATHS = groq`
    *[_type == 'portfolioProject' && defined(slug.current)][].slug.current
`;
