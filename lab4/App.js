import React, { useState, useEffect, useCallback } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TouchableOpacity, 
  Alert, Modal, TextInput, Button, SafeAreaView, 
  Platform, StatusBar as RNStatusBar 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { File, Directory, Paths } from 'expo-file-system';

export default function App() {
  const [currentDir, setCurrentDir] = useState(Paths.document); 
  const [items, setItems] = useState([]);
  const [memoryStats, setMemoryStats] = useState({ total: 0, free: 0, used: 0 });
  
  const [modalVisible, setModalVisible] = useState(null); 
  const [inputName, setInputName] = useState('');
  const [inputContent, setInputContent] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const refreshData = useCallback(async () => {
    try {
      const content = await currentDir.list(); 
      setItems(content);

      const total = Paths.totalDiskSpace; 
      const free = Paths.availableDiskSpace;
      setMemoryStats({
        total: (total / 1024 ** 3).toFixed(2),
        free: (free / 1024 ** 3).toFixed(2),
        used: ((total - free) / 1024 ** 3).toFixed(2)
      });
    } catch (e) {
      console.error("Помилка оновлення даних:", e);
    }
  }, [currentDir]);

  useEffect(() => { 
    refreshData(); 
  }, [refreshData]);

  const navigateTo = (item) => {
    if (item instanceof Directory) setCurrentDir(item);
  };

  const goUp = () => {
    if (currentDir.uri !== Paths.document.uri) {
      setCurrentDir(currentDir.parentDirectory); 
    }
  };

  const createFolder = async () => {
    if (!inputName.trim()) return;
    try {
      const newFolder = new Directory(currentDir, inputName); 
      await newFolder.create({ intermediates: true, idempotent: true }); 
      closeModal();
      refreshData();
    } catch (e) {
      Alert.alert("Помилка", "Не вдалося створити папку");
    }
  };

  const createFile = async () => {
    if (!inputName.trim()) return;
    try {
      const newFile = new File(currentDir, `${inputName}.txt`); 
      await newFile.create({ intermediates: true }); 
      
      if (inputContent) {
        await newFile.write(inputContent); 
      } else {
        await newFile.write(""); 
      }
      
      closeModal();
      refreshData();
    } catch (e) {
      Alert.alert("Помилка", "Не вдалося створити файл");
    }
  };

  const openFileForEdit = async (file) => {
    try {
      setSelectedItem(file);
      const content = await file.text(); 
      setInputContent(content);
      setModalVisible('edit');
    } catch (e) {
      Alert.alert("Помилка", "Не вдалося прочитати файл");
    }
  };

  const saveEdit = async () => {
    try {
      await selectedItem.write(inputContent);
      closeModal();
      refreshData();
    } catch (e) {
      Alert.alert("Помилка", "Не вдалося зберегти зміни");
    }
  };

  const showDetails = async (item) => {
    try {
      const metadata = await item.info(); 
      const fileExtension = item instanceof Directory ? "Папка" : Paths.extname(item.uri);
      
      setSelectedItem({
        name: item.name,
        type: fileExtension || "Файл без розширення",
        size: metadata.size,
        modified: new Date(metadata.modificationTime).toLocaleString(), 
        uri: item.uri
      });
      
      setModalVisible('details');
    } catch (e) {
      Alert.alert("Помилка", "Не вдалося отримати атрибути");
    }
  };

  const confirmDelete = (item) => {
    Alert.alert("Видалення", `Вилучити ${item.name}?`, [
      { text: "Скасувати", style: "cancel" },
      { text: "Видалити", style: "destructive", onPress: async () => {
        try {
          await item.delete(); 
          refreshData();
        } catch (e) {
          Alert.alert("Помилка", "Не вдалося видалити об'єкт");
        }
      }}
    ]);
  };

  const closeModal = () => {
    setModalVisible(null);
    setInputName('');
    setInputContent('');
    setSelectedItem(null);
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <TouchableOpacity 
        style={styles.itemInfo} 
        onLongPress={() => showDetails(item)}
        onPress={() => item instanceof Directory ? navigateTo(item) : openFileForEdit(item)}
      >
        <Text style={styles.itemIcon}>{item instanceof Directory ? "📁" : "📄"}</Text>
        <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => confirmDelete(item)} style={styles.deleteBtnContainer}>
        <Text style={styles.deleteBtn}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>Сховище: {memoryStats.used} / {memoryStats.total} ГБ</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(memoryStats.used / memoryStats.total) * 100}%` }]} />
        </View>
        <View style={styles.statsRow}>
          <Text style={styles.statsTextHighlight}>Вільно: {memoryStats.free} ГБ</Text>
        </View>
      </View>

      <View style={styles.navBar}>
        <TouchableOpacity onPress={goUp} disabled={currentDir.uri === Paths.document.uri}>
          <Text style={[styles.upBtn, currentDir.uri === Paths.document.uri && {opacity: 0.2}]}>⬆️ Назад</Text>
        </TouchableOpacity>
        <Text style={styles.pathText} numberOfLines={1}>
          / {Paths.basename(currentDir.uri)}
        </Text>
      </View>

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={item => item.uri}
        ListEmptyComponent={<Text style={styles.emptyText}>Тут поки що нічого немає</Text>}
      />

      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fab} onPress={() => setModalVisible('folder')}>
          <Text style={styles.fabText}>+📁</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.fab, styles.fabFile]} onPress={() => setModalVisible('file')}>
          <Text style={styles.fabText}>+📄</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={!!modalVisible} animationType="fade" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {modalVisible === 'folder' ? "Нова папка" : 
               modalVisible === 'file' ? "Новий файл" : 
               modalVisible === 'edit' ? "Редагування" : "Атрибути файлу"}
            </Text>
            
            {modalVisible === 'details' ? (
              <View style={styles.detailsBox}>
                <Text style={styles.detailsText}><Text style={styles.detailsLabel}>Назва: </Text>{selectedItem?.name}</Text>
                <Text style={styles.detailsText}><Text style={styles.detailsLabel}>Тип: </Text>{selectedItem?.type}</Text>
                <Text style={styles.detailsText}>
                  <Text style={styles.detailsLabel}>Розмір: </Text>
                  {selectedItem?.size > 1024 ? (selectedItem.size / 1024).toFixed(2) + " КБ" : selectedItem?.size + " байт"}
                </Text>
                <Text style={styles.detailsText}><Text style={styles.detailsLabel}>Змінено: </Text>{selectedItem?.modified}</Text>
                <View style={{marginTop: 20}}>
                  <Button title="Зрозуміло" color="#00D2FF" onPress={closeModal} />
                </View>
              </View>
            ) : (
              <>
                {(modalVisible === 'folder' || modalVisible === 'file') && (
                  <TextInput 
                    style={styles.input} 
                    placeholder="Назва..." 
                    placeholderTextColor="#666" 
                    value={inputName} 
                    onChangeText={setInputName} 
                  />
                )}
                {(modalVisible === 'file' || modalVisible === 'edit') && (
                  <TextInput 
                    style={[styles.input, styles.textArea]} 
                    placeholder="Введіть текст..." 
                    placeholderTextColor="#666" 
                    multiline 
                    value={inputContent} 
                    onChangeText={setInputContent} 
                  />
                )}
                <View style={styles.modalButtons}>
                  <Button title="Скасувати" color="#FF453A" onPress={closeModal} />
                  <Button 
                    title="Зберегти" 
                    color="#00D2FF" 
                    onPress={modalVisible === 'folder' ? createFolder : (modalVisible === 'edit' ? saveEdit : createFile)} 
                  />
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#121212', 
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0 
  },
  statsContainer: { 
    padding: 20, 
    backgroundColor: '#1C1C1E', 
    borderBottomWidth: 1, 
    borderColor: '#2C2C2E' 
  },
  statsTitle: { 
    fontWeight: 'bold', 
    marginBottom: 10, 
    color: '#FFFFFF', 
    fontSize: 14 
  },
  progressBar: { 
    height: 6, 
    backgroundColor: '#3A3A3C', 
    borderRadius: 3, 
    marginBottom: 8 
  },
  progressFill: { 
    height: '100%', 
    backgroundColor: '#00D2FF', 
    borderRadius: 3 
  },
  statsRow: { 
    flexDirection: 'row', 
    justifyContent: 'flex-end' 
  },
  statsTextHighlight: { 
    color: '#32D74B', 
    fontSize: 13, 
    fontWeight: '600' 
  },
  navBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 15, 
    backgroundColor: '#2C2C2E' 
  },
  upBtn: { 
    fontSize: 15, 
    marginRight: 15, 
    color: '#00D2FF', 
    fontWeight: 'bold' 
  },
  pathText: { 
    flex: 1, 
    color: '#8E8E93', 
    fontSize: 15, 
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' 
  },
  itemContainer: { 
    flexDirection: 'row', 
    padding: 15, 
    backgroundColor: '#1C1C1E', 
    marginBottom: 2, 
    alignItems: 'center' 
  },
  itemInfo: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  itemIcon: { 
    fontSize: 24, 
    marginRight: 15 
  },
  itemName: { 
    fontSize: 16, 
    color: '#E5E5EA' 
  },
  deleteBtnContainer: { 
    padding: 8, 
    backgroundColor: '#2C1C1E', 
    borderRadius: 8 
  },
  deleteBtn: { 
    fontSize: 18 
  },
  emptyText: { 
    textAlign: 'center', 
    marginTop: 50, 
    color: '#636366', 
    fontSize: 16 
  },
  fabContainer: { 
    position: 'absolute', 
    bottom: 30, 
    right: 20, 
    flexDirection: 'row' 
  },
  fab: { 
    width: 56, 
    height: 56, 
    borderRadius: 28, 
    backgroundColor: '#00D2FF', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginLeft: 15, 
    elevation: 5 
  },
  fabFile: { 
    backgroundColor: '#32D74B' 
  },
  fabText: { 
    color: '#000', 
    fontSize: 22, 
    fontWeight: 'bold' 
  },
  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.85)', 
    justifyContent: 'center', 
    padding: 25 
  },
  modalContent: { 
    backgroundColor: '#1C1C1E', 
    borderRadius: 20, 
    padding: 25, 
    borderWidth: 1, 
    borderColor: '#3A3A3C' 
  },
  modalTitle: { 
    fontSize: 19, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    color: '#FFF', 
    textAlign: 'center' 
  },
  input: { 
    backgroundColor: '#2C2C2E', 
    borderRadius: 10, 
    padding: 15, 
    color: '#FFF', 
    marginBottom: 15, 
    fontSize: 16 
  },
  textArea: { 
    height: 150, 
    textAlignVertical: 'top' 
  },
  modalButtons: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 10 
  },
  detailsBox: { 
    gap: 12 
  },
  detailsText: { 
    color: '#E5E5EA', 
    fontSize: 15 
  },
  detailsLabel: { 
    color: '#8E8E93', 
    fontWeight: 'bold' 
  }
});