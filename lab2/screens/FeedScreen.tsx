import { useState, useCallback } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ARTICLES_DB } from '../data/database';
import FeedCard from '../components/FeedCard';

const BATCH_LIMIT = 4;

export default function FeedScreen() {
    const [isPulling, setIsPulling] = useState(false);
    const [items, setItems] = useState(ARTICLES_DB.slice(0, BATCH_LIMIT));
    const [isFetchingTail, setIsFetchingTail] = useState(false);

    const handleRefresh = useCallback(() => {
        setIsPulling(true);
        setTimeout(() => {
            setItems(ARTICLES_DB.slice(0, BATCH_LIMIT));
            setIsPulling(false);
        }, 800);
    }, []);

    const fetchMoreData = () => {
        if (isFetchingTail || items.length >= ARTICLES_DB.length) return;
        
        setIsFetchingTail(true);
        setTimeout(() => {
            const nextChunk = ARTICLES_DB.slice(items.length, items.length + BATCH_LIMIT);
            setItems(prev => [...prev, ...nextChunk]);
            setIsFetchingTail(false);
        }, 1200);
    };

    const renderTail = () => {
        if (isFetchingTail) return <ActivityIndicator size="large" color="#00E5FF" style={styles.spinner} />;
        if (items.length >= ARTICLES_DB.length) {
            return <Text style={styles.endText}>— Ви дочитали інтернет —</Text>;
        }
        return null;
    };

    return (
        <SafeAreaView style={styles.bg} edges={['left', 'right']}>
            <FlatList
                data={items}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <FeedCard article={item} />}
                refreshControl={
                    <RefreshControl refreshing={isPulling} onRefresh={handleRefresh} tintColor="#00E5FF" />
                }
                onEndReached={fetchMoreData}
                onEndReachedThreshold={0.3}
                ListFooterComponent={renderTail}
                contentContainerStyle={styles.listPad}
                ListHeaderComponent={() => (
                    <Text style={{ color: '#A0A0B5', marginBottom: 10, textAlign: 'center' }}>
                        Останні оновлення
                    </Text>
                )}
                ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                initialNumToRender={4}
                maxToRenderPerBatch={4}
                windowSize={10}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    bg: { 
      flex: 1, 
      backgroundColor: '#0B0B12' 
    },
    listPad: { 
      paddingBottom: 40, 
      paddingTop: 16 
    },
    spinner: { 
      marginVertical: 20 
    },
    endText: { 
      color: '#555', 
      textAlign: 'center', 
      marginTop: 20, 
      fontStyle: 'italic' 
    }
});