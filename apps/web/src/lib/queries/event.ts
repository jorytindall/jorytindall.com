import { groq } from 'next-sanity';
import { RICH_TEXT_ITEM } from './fragments';

export const GET_EVENTS = groq`
    *[_type == 'event' && slug.current == $slug][0] {
        _id,
        title,
        "slug": slug.current,
        eventFormat,
        date,
        endDate,
        performances[]{ _key, date, note },
        image,
        location,
        description {
            ...,
            content[]${RICH_TEXT_ITEM}
        },
        url
    }
`;

export const GET_EVENT_PATHS = groq`
    *[_type == 'event' && defined(slug.current)][].slug.current
`;

export const GET_ALL_EVENTS = groq`
    *[_type == 'event'][] {
        _id,
        title,
        "slug": slug.current,
        eventFormat,
        date,
        endDate,
        performances[]{ _key, date, note },
        image,
        location,
        description,
    } | order(date asc)
`;
