import { Document, Image, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";

const styles = StyleSheet.create({
    page: { padding: 24, fontSize: 12 },
    title: { fontSize: 14, fontWeight: "bold", marginBottom: 6 },
    bubble: { padding: 10, borderRadius: 6, marginBottom: 10 },
    user: { backgroundColor: "#f0f0f0" },
    ai: { backgroundColor: "#fafafa", borderWidth: 1, borderColor: "#ddd" },
    aiText: { marginBottom: 4 },
});

const parseMarkdown = (markdown: string) => {
    return unified().use(remarkParse).use(remarkGfm).parse(markdown);
};


const renderNode = (node: any): any => {
    switch (node.type) {
        case "heading":
            return (
                <Text
                    key={crypto.randomUUID()}
                    style={{ fontSize: 14, fontWeight: "bold", marginBottom: 4 }}
                >
                    {node?.children?.map((child: any) => renderNode(child))}
                </Text>
            );

        case "paragraph":
            return (
                <Text key={crypto.randomUUID()}
                    style={{ marginBottom: 4 }}>
                    {node?.children?.map((child: any) => renderNode(child))}
                </Text>
            );

        case "text":
            return <Text key={crypto.randomUUID()}>{node.value}</Text>;

        case "strong":
            return (
                <Text key={crypto.randomUUID()}
                    style={{ fontWeight: "bold" }}>
                    {node?.children?.map((child: any) => renderNode(child))}
                </Text>
            );

        case "emphasis":
            return (
                <Text key={crypto.randomUUID()} style={{ fontStyle: "italic" }}>
                    {node?.children?.map((child: any) => renderNode(child))}
                </Text>
            );


        case "list":
            return (
                <View key={crypto.randomUUID()} style={{ marginBottom: 8, paddingLeft: 12 }}>
                    {node.children.map((child: any) => renderNode(child))}
                </View>
            );

        case "listItem":
            return (
                <View key={crypto.randomUUID()} style={{ flexDirection: "row", marginBottom: 2 }}>
                    <Text style={{ marginRight: 6 }}>
                        {node.checked === true ? "☑️" : node.checked === false ? "☐" : "•"}
                    </Text>
                    <View style={{ flex: 1 }}>
                        {node.children.map((child: any) => renderNode(child))}
                    </View>
                </View>
            );

        case "table":
            return (
                <View key={crypto.randomUUID()} style={{ marginVertical: 8 }}>
                    {node.children.map((row: any, rowIndex: number) => (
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
                                    {cell?.children?.map((c: any) => renderNode(c))}
                                </View>
                            ))}
                        </View>
                    ))}
                </View>
            );

        default:
            return null;
    }
};

const ChatPdf = ({ item }: { item: any }) => (
    <Document>
        <Page size="A4" style={styles.page}>
            <Text style={styles.title}>User</Text>
            <View style={[styles.bubble, styles.user]}>
                <Text>{item.user}</Text>
            </View>

            <Text style={styles.title}>AI</Text>
            <View>
                {item?.ai?.map((aiItem: any, i: number) => {
                    const textNodes = aiItem.text
                        ? parseMarkdown(aiItem.text).children.map((node: any) => renderNode(node))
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
);

export default ChatPdf;
