import { SectionList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TEAM_DIRECTORY } from "../data/database";

export default function PeopleScreen() {
    return (
        <SafeAreaView style={styles.layout}>
            <SectionList
                sections={TEAM_DIRECTORY}
                keyExtractor={(item) => item.uid}
                stickySectionHeadersEnabled={false}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <View style={styles.avatarPlaceholder} />
                        <Text style={styles.nameLabel}>{item.fullName}</Text>
                    </View>
                )}
                renderSectionHeader={({ section: { department } }) => (
                    <Text style={styles.deptHeader}>{department}</Text>
                )}
                contentContainerStyle={styles.scrollArea}
                ItemSeparatorComponent={() => (
                    <View style={{ height: 1, backgroundColor: '#3A3A52', marginLeft: 55, marginBottom: 8 }} />
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    layout: { 
        flex: 1, 
        backgroundColor: '#0B0B12' 
    },
    scrollArea: { 
        paddingHorizontal: 16, 
        paddingBottom: 30 
    },
    deptHeader: {
        color: '#00E5FF',
        fontSize: 18,
        fontWeight: '800',
        marginTop: 25,
        marginBottom: 10,
        textTransform: 'uppercase',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E1E2C',
        padding: 12,
        borderRadius: 10,
        marginBottom: 8,
    },
    avatarPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#3A3A52',
        marginRight: 15,
    },
    nameLabel: { 
        color: '#E0E0FF', 
        fontSize: 16 
    }
});