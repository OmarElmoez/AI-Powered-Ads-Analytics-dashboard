import { Document, Image, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import { useChatStore } from "../../store/chat";

const styles = StyleSheet.create({
    page: { padding: 24, fontSize: 12, fontFamily: "Helvetica" },
    title: { fontSize: 14, fontWeight: "bold", marginBottom: 10, color: "#003366" },
    bubble: { padding: 10, borderRadius: 6, marginBottom: 10 },
    user: { backgroundColor: "#f0f0f0" },
    ai: { backgroundColor: "#e6f7ff", borderWidth: 1, borderColor: "#ddd" },
    aiText: { marginBottom: 4 },
    header: { fontSize: 18, fontWeight: "bold", color: "#003366" },
    centerText: { marginBottom: 20, alignItems: "center" }
});

const parseMarkdown = (markdown: string) => {
    return unified().use(remarkParse).use(remarkGfm).parse(markdown);
};


const renderNode = (node: any, index: number): any => {
    switch (node.type) {
        case "image":
            return (
                <View
                    key={index}
                    style={{
                        width: 512,
                        display: 'flex',
                        alignItems: "center",
                        borderRadius: 20,
                        paddingTop: 20,
                        paddingBottom: 20
                    }}
                >
                    <Image
                        src={node.url}
                        style={{
                            width: "70%",
                            borderRadius: 10
                        }}
                    />
                </View>
            );

        case "heading":
            return (
                <Text
                    key={index}
                    style={{ fontSize: 14, fontWeight: "bold", marginBottom: 4, marginTop: 4 }}
                >
                    {node?.children?.map((child: any, index: number) => renderNode(child, index))}
                </Text>
            );

        case "paragraph":
            return (
                <View key={index} style={{ marginBottom: 6 }}>
                    {node.children.map((child: any, i: number) =>
                        renderNode(child, i)
                    )}
                </View>
            );

        case "text":
            return <Text key={index} style={{ marginTop: 4 }}>{node.value}</Text>;

        case "strong":
            return (
                <Text key={index}
                    style={{ fontWeight: "bold" }}>
                    {node?.children?.map((child: any, index: number) => renderNode(child, index))}
                </Text>
            );

        case "emphasis":
            return (
                <Text key={index} style={{ fontStyle: "italic" }}>
                    {node?.children?.map((child: any, index: number) => renderNode(child, index))}
                </Text>
            );

        case "list":
            return (
                <View key={index} style={{ marginBottom: 8, paddingLeft: 12 }}>
                    {node.children.map((child: any, index: number) => renderNode(child, index))}
                </View>
            );

        case "listItem":
            return (
                <View key={index} style={{ flexDirection: "row", marginBottom: 2 }}>
                    <Text style={{ marginRight: 6 }}>
                        {node.checked === true ? "☑️" : node.checked === false ? "☐" : "•"}
                    </Text>
                    <View style={{ flex: 1 }}>
                        {node.children.map((child: any, index: number) => renderNode(child, index))}
                    </View>
                </View>
            );

        case "table":
            return (
                <View key={index} style={{ marginVertical: 8 }}>
                    {node?.children?.map((row: any, rowIndex: number) => (
                        <View
                            key={rowIndex}
                            style={{ flexDirection: "row", borderBottomWidth: 1, borderColor: "#ccc" }}
                        >
                            {row?.children?.map((cell: any, cellIndex: number) => (
                                <View
                                    key={cellIndex}
                                    style={{
                                        flex: 1,
                                        borderRightWidth: cellIndex < row.children.length - 1 ? 1 : 0,
                                        borderColor: "#ccc",
                                        padding: 4,
                                    }}
                                >
                                    {cell?.children?.map((c: any, index: number) => renderNode(c, index))}
                                </View>
                            ))}
                        </View>
                    ))}
                </View>
            );

        case "link":
            return (
                <Link
                    key={index}
                    src={node.url}
                    style={{ color: "#0645AD", textDecoration: "underline" }}
                >
                    {node.children?.map((child: any, i: number) => renderNode(child, i))}
                </Link>
            );

        case "code":
            return (
                <View
                    key={index}
                    style={{
                        backgroundColor: "#f5f5f5",
                        borderRadius: 6,
                        padding: 6,
                        marginVertical: 4,
                    }}
                >
                    <Text style={{ fontFamily: "Courier", fontSize: 12 }}>
                        {node.value}
                    </Text>
                </View>
            );
        default:
            return null;
    }
};


const EMOJI_REGEX =
    /(\p{Extended_Pictographic}|\p{Emoji_Presentation})/gu;


function removeEmojis(text: string) {
    return text.replace(EMOJI_REGEX, "");
}


const ChatPdf = ({ item }: { item: any }) => {
    const labelCurrentConversation = useChatStore((s) => s?.currentConversation?.label)
    return (
        <Document>
            <Page size="A4" style={styles.page}>

                <View style={styles.centerText}>
                    <Text style={styles.header}>
                        ATMK AI Agent Answer - {labelCurrentConversation}
                    </Text>
                </View>

                <Text style={styles.title}>User</Text>
                <View style={[styles.bubble, styles.user]}>
                    <Text>{item.user}</Text>
                </View>

                <Text style={styles.title}>AI</Text>
                <View>
                    {item?.ai?.map((aiItem: any, i: number) => {
                        const textNodes = aiItem.text
                            ? parseMarkdown(removeEmojis(aiItem.text))?.children.map((node: any, index: number) => renderNode(node, index))
                            : null;

                        const chartNode = aiItem.chartImage ? (
                            <Image key={`chart-${i}`} src={aiItem.chartImage} style={{ width: '100%', height: 250, marginBottom: 10 }} />
                        ) : null;
                        return (
                            <View key={i}>
                                {textNodes}
                                {chartNode}
                            </View>
                        );
                    })}
                </View>
            </Page>
        </Document>
    )
};

export default ChatPdf;