import {
    isFullPage,
    isFullBlock,
} from "@notionhq/client";
import { notion } from "@/lib/notion";
import type { Post } from "@/types/post";
import { posts } from "@/data/posts";
import type { BlockObjectResponse } from "@notionhq/client";


export async function getPublishedPosts(): Promise<Post[]> {
    const response = await notion.dataSources.query({
        data_source_id: process.env.NOTION_DATA_SOURCE_ID!,

        filter: {
            property: "Status",
            select: {
                equals: "Public",
            },
        },

        sorts: [
            {
                property: "Date",
                direction: "descending",
            },
        ],
    });

    return response.results
        .filter(isFullPage)
        .map((page) => {
            const properties = page.properties;

            const title =
                properties.Title.type === "title"
                ? properties.Title.title[0]?.plain_text ?? "" 
                : "";

            const slug = 
                properties.Slug.type === "rich_text"
                ? properties.Slug.rich_text[0]?.plain_text ?? ""
                : "";

            const summary =
                properties.Summary.type === "rich_text"
                ? properties.Summary.rich_text[0]?.plain_text ?? ""
                : "";

            const date = 
                properties.Date.type === "date"
                ? properties.Date.date?.start ?? ""
                : "";

            const category = 
                properties.Category.type === "select"
                ? properties.Category.select?.name ?? ""
                : "";

            const tags = 
                properties.Tags.type === "multi_select"
                ? properties.Tags.multi_select.map((tag) => tag.name)
                : [];


            return {
                id: page.id,
                title,
                slug,
                summary,
                date,
                category,   
                tags,
            };
        });
    }

export async function getPostByslug(slug: string): Promise<Post | null> {
    const response = await notion.dataSources.query({
        data_source_id: process.env.NOTION_DATA_SOURCE_ID!,

        filter: {
            and: [
                {
                    property: "Status",
                    select: {
                        equals: "Public",
                    },
                },
                {
                    property: "Slug",
                    rich_text: {
                        equals: slug,
                    },
                }
            ]
        },
        page_size: 1,
    });
    const page = response.results.find(isFullPage);

    if(!page) {
        return null;
    }

    const properties = page.properties;

const title =
        properties.Title.type === "title"
            ? properties.Title.title[0]?.plain_text ?? ""
            : "";

    const postSlug =
        properties.Slug.type === "rich_text"
            ? properties.Slug.rich_text[0]?.plain_text ?? ""
            : "";

    const summary =
        properties.Summary.type === "rich_text"
            ? properties.Summary.rich_text[0]?.plain_text ?? ""
            : "";

    const date =
        properties.Date.type === "date"
            ? properties.Date.date?.start ?? ""
            : "";

    const category =
        properties.Category.type === "select"
            ? properties.Category.select?.name ?? ""
            : "";

    const tags =
        properties.Tags.type === "multi_select"
            ? properties.Tags.multi_select.map((tag) => tag.name)
            : [];


    return {
        id: page.id,
        title,
        slug: postSlug,
        summary,
        date,
        category,
        tags
    };
}

export async function getPostContent(
    pageId: string
): Promise<string> {
    const response = await notion.pages.retrieveMarkdown({
        page_id: pageId,
    });

    return response.markdown;
}