import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { AppContext } from '../context/AppContext';

export default function StudentDashboard({ navigation }) {
  const { teachers, groups, submitProposal } = useContext(AppContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [proposalTitle, setProposalTitle] = useState('');

  const myGroups = groups; // In real app, filter by student ID

  const handleSubmit = () => {
    if (!proposalTitle.trim()) {
      Alert.alert('Error', 'Please enter a project title');
      return;
    }
    submitProposal(selectedTeacher.id, proposalTitle);
    setModalVisible(false);
    setProposalTitle('');
    Alert.alert('Success', 'Proposal submitted!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎓 Student Dashboard</Text>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.replace('RoleSelector')}
        >
          <Text style={styles.logoutText}>Change Role</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Available Teachers</Text>
        {teachers.map(teacher => {
          const isFull = teacher.acceptedGroups >= teacher.capacity;
          return (
            <View key={teacher.id} style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.teacherName}>{teacher.name}</Text>
                <Text style={styles.badge}>
                  {teacher.acceptedGroups}/{teacher.capacity}
                </Text>
              </View>
              <TouchableOpacity
                style={[styles.submitBtn, isFull && styles.disabledBtn]}
                disabled={isFull}
                onPress={() => {
                  setSelectedTeacher(teacher);
                  setModalVisible(true);
                }}
              >
                <Text style={styles.btnText}>
                  {isFull ? 'Full' : 'Submit Proposal'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}

        <Text style={styles.sectionTitle}>My Proposals</Text>
        {myGroups.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.mutedText}>No proposals yet.</Text>
          </View>
        ) : (
          myGroups.map(group => {
            const teacher = teachers.find(t => t.id === group.teacherId);
            return (
              <View key={group.id} style={styles.card}>
                <View style={styles.row}>
                  <Text style={styles.proposalTitle}>{group.title}</Text>
                  <Text
                    style={[
                      styles.statusBadge,
                      group.status === 'pending'
                        ? styles.pendingBadge
                        : styles.acceptedBadge,
                    ]}
                  >
                    {group.status.toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.mutedText}>Teacher: {teacher?.name}</Text>
              </View>
            );
          })
        )}
      </ScrollView>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Submit Proposal</Text>
            <Text style={styles.modalSubtitle}>
              Teacher: {selectedTeacher?.name}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Enter project title"
              value={proposalTitle}
              onChangeText={setProposalTitle}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, styles.submitModalBtn]}
                onPress={handleSubmit}
              >
                <Text style={styles.submitBtnText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafaf8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e6df',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e2a1e',
  },
  logoutBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#8aa88a',
    borderRadius: 8,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 12,
    paddingHorizontal: 20,
    color: '#1e2a1e',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e6df',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  teacherName: {
    fontSize: 18,
    fontWeight: '600',
  },
  badge: {
    backgroundColor: '#e2e6df',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
  },
  submitBtn: {
    backgroundColor: '#6b8f6b',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabledBtn: {
    backgroundColor: '#cbd5c0',
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
  },
  proposalTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: '500',
  },
  pendingBadge: {
    backgroundColor: '#f0eee3',
    color: '#6b5e3a',
  },
  acceptedBadge: {
    backgroundColor: '#e0f0e0',
    color: '#2d5a2d',
  },
  mutedText: {
    fontSize: 12,
    color: '#5b6e5b',
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#5b6e5b',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e2e6df',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: '#e2e6df',
  },
  submitModalBtn: {
    backgroundColor: '#6b8f6b',
  },
  cancelBtnText: {
    color: '#1e2a1e',
    fontWeight: '500',
  },
  submitBtnText: {
    color: '#fff',
    fontWeight: '500',
  },
});