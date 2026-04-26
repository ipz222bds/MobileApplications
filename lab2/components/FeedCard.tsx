import { StyleSheet, Text, View, Image, Pressable } from "react-native";
import { Article, AppNavParams } from "../types";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

interface Props {
    article: Article;
}

export default function FeedCard({ article }: Props) {
    const nav = useNavigation<StackNavigationProp<AppNavParams>>();

    return (
        <Pressable
            style={({ pressed }) => [styles.wrapper, pressed && styles.pressed]}
            onPress={() => nav.navigate('ArticleView', { itemData: article })}
        >
            <Image source={{ uri: article.image }} style={styles.thumbnail} />
            <View style={styles.infoArea}>
                <Text style={styles.headlineText} numberOfLines={3}>
                    {article.title}
                </Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flexDirection: 'row',
        backgroundColor: '#1E1E2C',
        borderRadius: 12,
        marginBottom: 16,
        marginHorizontal: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#3A3A52',
        elevation: 5,
    },
    pressed: {
        opacity: 0.7,
        transform: [{ scale: 0.98 }],
    },
    thumbnail: {
        width: 120,
        height: 120,
    },
    infoArea: {
        flex: 1,
        padding: 12,
        justifyContent: 'center',
    },
    headlineText: {
        color: '#E0E0FF',
        fontSize: 16,
        fontWeight: '600',
    }
});