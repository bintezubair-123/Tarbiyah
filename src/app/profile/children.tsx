import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Modal, StyleSheet, View } from 'react-native';

import { ChildProfileCard, EmptyState } from '@/components/features';
import { AppHeader } from '@/components/navigation';
import {
  AppText,
  Button,
  Card,
  InputField,
  ScreenContainer,
  SegmentedControl,
} from '@/components/ui';
import { useAppState } from '@/context';
import { Colors, Radii, Spacing } from '@/theme';
import type { AgeGroupId, ChildProfile } from '@/types';

const AGE_SEGMENTS: { value: AgeGroupId; label: string }[] = [
  { value: '3-5', label: '3–5 yrs' },
  { value: '6-8', label: '6–8 yrs' },
  { value: '9-12', label: '9–12 yrs' },
];

/**
 * Screen 19: Child Profiles
 * Privacy-first management of child age groups and optional nicknames (no photos/full names).
 * Supports Add, Edit, and Delete with AsyncStorage persistence.
 */
export default function ChildProfilesScreen() {
  const { children, addChild, updateChild, removeChild } = useAppState();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingChild, setEditingChild] = useState<ChildProfile | null>(null);
  const [draftAge, setDraftAge] = useState<AgeGroupId>('3-5');
  const [draftNickname, setDraftNickname] = useState('');

  const openAdd = () => {
    setEditingChild(null);
    setDraftAge('3-5');
    setDraftNickname('');
    setModalVisible(true);
  };

  const openEdit = (child: ChildProfile) => {
    setEditingChild(child);
    setDraftAge(child.ageGroup);
    setDraftNickname(child.nickname ?? '');
    setModalVisible(true);
  };

  const handleSave = () => {
    if (editingChild) {
      updateChild(editingChild.id, {
        ageGroup: draftAge,
        nickname: draftNickname,
      });
    } else {
      addChild(draftAge, draftNickname);
    }
    setModalVisible(false);
  };

  const confirmDelete = (child: ChildProfile) => {
    Alert.alert(
      'Remove Child Profile?',
      'Only age preferences are removed. Your articles and activity progress remain safe.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => removeChild(child.id),
        },
      ]
    );
  };

  return (
    <ScreenContainer contentContainerStyle={styles.content}>
      <AppHeader showBack title="Child Profiles" onBack={() => router.back()} />

      <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
        Only age groups are needed to personalize your articles and activities. No photos or full
        names are stored.
      </AppText>

      {children.length > 0 ? (
        <View style={styles.list}>
          {children.map((child) => (
            <ChildProfileCard
              key={child.id}
              child={child}
              onEdit={() => openEdit(child)}
              onDelete={() => confirmDelete(child)}
            />
          ))}
        </View>
      ) : (
        <EmptyState
          icon="child_care"
          title="No Child Profiles Yet"
          description="Add an age group so Tarbiyah can tailor daily Urdu guides and bonding activities."
        />
      )}

      <Button variant="primary" icon="add" label="Add Child" onPress={openAdd} />

      {/* Add / Edit Child Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalBackdrop}>
          <Card variant="default" elevated style={styles.modalCard}>
            <AppText variant="titleLg">
              {editingChild ? 'Edit Child Profile' : 'Add Child Profile'}
            </AppText>

            <View style={styles.modalField}>
              <AppText variant="labelMd">Age Group</AppText>
              <SegmentedControl
                options={AGE_SEGMENTS}
                selectedValue={draftAge}
                onChange={setDraftAge}
                variant="soft"
              />
            </View>

            <InputField
              label="Nickname (Optional)"
              placeholder="e.g., Little Star"
              value={draftNickname}
              onChangeText={setDraftNickname}
              autoCapitalize="words"
              inputBackgroundColor={Colors.warmCream}
            />

            <View style={styles.modalActions}>
              <Button
                variant="secondary"
                label="Cancel"
                fullWidth={false}
                onPress={() => setModalVisible(false)}
                style={styles.modalBtn}
              />
              <Button
                variant="primary"
                label="Save"
                fullWidth={false}
                onPress={handleSave}
                style={styles.modalBtn}
              />
            </View>
          </Card>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl,
  },
  list: {
    gap: 12,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(38, 53, 44, 0.35)',
    justifyContent: 'center',
    padding: Spacing.pageMargin,
  },
  modalCard: {
    gap: Spacing.md,
    borderRadius: Radii.xl,
  },
  modalField: {
    gap: Spacing.sm,
  },
  modalActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  modalBtn: {
    flex: 1,
  },
});
