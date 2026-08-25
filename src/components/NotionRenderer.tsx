import type {
    BlockObjectResponse,
    RichTextItemResponse,
} from "@notionhq/client";

type NotionRendererProps = {
    blocks: BlockObjectResponse[];
};

type NumberedListItemBlock = Extract<
    BlockObjectResponse,
    { type: "numbered_list_item" }
>;

type BulletedListItemBlock = Extract<
    BlockObjectResponse,
    { type: "bulleted_list_item" }
>;

function renderRichText(richText: RichTextItemResponse[]) {
    return richText.map((text, index) => {
        let content = <>{text.plain_text}</>;

        // 굵게
        if (text.annotations.bold) {
            content = <strong>{content}</strong>;
        }

        // 기울임
        if (text.annotations.italic) {
            content = <em>{content}</em>;
        }

        // 인라인 코드
        if (text.annotations.code) {
            content = <code>{content}</code>;
        }

        // 링크
        if (text.href) {
            content = (
                <a href={text.href}>
                    {content}
                </a>
            );
        }

        return <span key={index}>{content}</span>;
    });
}

export default function NotionRenderer({
    blocks,
}: NotionRendererProps) {
    const elements = [];

    let i = 0;

    while (i < blocks.length) {
        const block = blocks[i];

        // 번호 목록
        if (block.type === "numbered_list_item") {
            const items: NumberedListItemBlock[] = [];

            while (i < blocks.length) {
                const currentBlock = blocks[i];

                if (currentBlock.type !== "numbered_list_item") {
                    break;
                }

                items.push(currentBlock);
                i++;
            }

            elements.push(
                <ol
                    key={items[0].id}
                    className="list-decimal list-inside"
                >
                    {items.map((item) => (
                        <li key={item.id}>
                            {renderRichText(
                                item.numbered_list_item.rich_text
                            )}
                        </li>
                    ))}
                </ol>
            );

            continue;
        }

        // 점 목록
        if (block.type === "bulleted_list_item") {
            const items: BulletedListItemBlock[] = [];

            while (i < blocks.length) {
                const currentBlock = blocks[i];

                if (currentBlock.type !== "bulleted_list_item") {
                    break;
                }

                items.push(currentBlock);
                i++;
            }

            elements.push(
                <ul
                    key={items[0].id}
                    className="list-disc list-inside"
                >
                    {items.map((item) => (
                        <li key={item.id}>
                            {renderRichText(
                                item.bulleted_list_item.rich_text
                            )}
                        </li>
                    ))}
                </ul>
            );

            continue;
        }

        // 일반 문단
        if (block.type === "paragraph") {
            elements.push(
                <p key={block.id}>
                    {renderRichText(block.paragraph.rich_text)}
                </p>
            );
        }

        // 제목 1
        if (block.type === "heading_1") {
            elements.push(
                <h1 key={block.id}>
                    {renderRichText(block.heading_1.rich_text)}
                </h1>
            );
        }

        // 제목 2
        if (block.type === "heading_2") {
            elements.push(
                <h2 key={block.id}>
                    {renderRichText(block.heading_2.rich_text)}
                </h2>
            );
        }

        // 제목 3
        if (block.type === "heading_3") {
            elements.push(
                <h3 key={block.id}>
                    {renderRichText(block.heading_3.rich_text)}
                </h3>
            );
        }

        // 코드 블록
        if (block.type === "code") {
            elements.push(
                <pre key={block.id}>
                    <code>
                        {block.code.rich_text
                            .map((text) => text.plain_text)
                            .join("")}
                    </code>
                </pre>
            );
        }

        // 인용문
        if (block.type === "quote") {
            elements.push(
                <blockquote key={block.id}>
                    {renderRichText(block.quote.rich_text)}
                </blockquote>
            );
        }

        // 구분선
        if (block.type === "divider") {
            elements.push(
                <hr key={block.id} />
            );
        }

        // 이미지
        if (block.type === "image") {
            const imageUrl =
                block.image.type === "file"
                    ? block.image.file.url
                    : block.image.external.url;

            elements.push(
                <img
                    key={block.id}
                    src={imageUrl}
                    alt="Notion image"
                    className="max-w-full"
                />
            );
        }

        i++;
    }

    return <div>{elements}</div>;
}