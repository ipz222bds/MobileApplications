import { Text, View, Image, StyleSheet, ScrollView } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppNavParams } from "../types";

type RouteProps = NativeStackScreenProps<AppNavParams, 'ArticleView'>;

export default function ArticleView({ route }: RouteProps) {
    const { itemData } = route.params;

    return (
        <View style={styles.wrapper}>
            <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
                <Image source={{ uri: itemData.image }} style={styles.heroImg} />
                
                <View style={styles.sheet}>
                    <View style={styles.accentBadge} />
                    <Text style={styles.mainTitle}>{itemData.title}</Text>
                    <Text style={styles.bodyText}>{itemData.title}</Text>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: { 
        flex: 1, 
        backgroundColor: '#0B0B12' 
    },
    heroImg: { 
        width: '100%', 
        height: 350 
    },
    sheet: {
        padding: 24,
        backgroundColor: '#15151F',
        marginTop: -30,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        minHeight: 500,
    },
    accentBadge: {
        width: 50,
        height: 5,
        backgroundColor: '#00E5FF',
        borderRadius: 10,
        marginBottom: 20,
    },
    mainTitle: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    bodyText: {
        color: '#A0A0B5',
        fontSize: 16,
        lineHeight: 26,
    }
});