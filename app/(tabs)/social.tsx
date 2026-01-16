import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { ActivityCard } from '@/components/shared/ActivityCard';

const tabs = ['Activity', 'Friends', 'Listening'];

export default function SocialScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { activities } = useStore();
  const [activeTab, setActiveTab] = useState('Activity');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const friends = [
    {
      id: '1',
      name: 'Alex',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      isOnline: true,
      currentTrack: 'Midnight Dreams',
    },
    {
      id: '2',
      name: 'Sarah',
      avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
      isOnline: true,
      currentTrack: 'Electric Pulse',
    },
    {
      id: '3',
      name: 'Mike',
      avatar: 'https://randomuser.me/api/portraits/men/56.jpg',
      isOnline: false,
      currentTrack: null,
    },
    {
      id: '4',
      name: 'Emma',
      avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
      isOnline: true,
      currentTrack: 'Urban Nights',
    },
    {
      id: '5',
      name: 'David',
      avatar: 'https://randomuser.me/api/portraits/men/44.jpg',
      isOnline: false,
      currentTrack: null,
    },
  ];

  const listeningNow = activities.filter((a) => a.type === 'now_playing');

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 16, paddingBottom: 180 },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
          />
        }
      >
        {/* Header */}
        <Animated.View
          entering={FadeInDown.duration(600)}
          style={styles.header}
        >
          <Text style={[styles.title, { color: theme.text }]}>Social</Text>
        </Animated.View>

        {/* Tabs */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(600)}
          style={styles.tabContainer}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setActiveTab(tab);
              }}
              style={styles.tabButton}
            >
              {activeTab === tab ? (
                <LinearGradient
                  colors={['#9333ea', '#c026d3']}
                  style={styles.activeTab}
                >
                  <Text style={styles.activeTabText}>{tab}</Text>
                </LinearGradient>
              ) : (
                <View style={[styles.inactiveTab, { backgroundColor: theme.surface }]}>
                  <Text style={[styles.inactiveTabText, { color: theme.textSecondary }]}>
                    {tab}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Online Friends */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(600)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Online Friends
            </Text>
            <View style={styles.onlineCount}>
              <View style={[styles.onlineDot, { backgroundColor: theme.success }]} />
              <Text style={[styles.onlineText, { color: theme.textSecondary }]}>
                {friends.filter((f) => f.isOnline).length} online
              </Text>
            </View>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.friendsScroll}
          >
            {friends
              .filter((f) => f.isOnline)
              .map((friend) => (
                <TouchableOpacity key={friend.id} style={styles.friendCard}>
                  <Avatar
                    source={friend.avatar}
                    name={friend.name}
                    size="lg"
                    showStatus
                    status="online"
                  />
                  <Text style={[styles.friendName, { color: theme.text }]}>
                    {friend.name}
                  </Text>
                  {friend.currentTrack && (
                    <View style={styles.nowListening}>
                      <Ionicons
                        name="musical-notes"
                        size={10}
                        color={theme.primary}
                      />
                      <Text
                        style={[styles.nowListeningText, { color: theme.textSecondary }]}
                        numberOfLines={1}
                      >
                        {friend.currentTrack}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
          </ScrollView>
        </Animated.View>

        {/* Content based on active tab */}
        {activeTab === 'Activity' && (
          <Animated.View
            entering={FadeInDown.delay(300).duration(600)}
            style={styles.section}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Recent Activity
            </Text>
            {activities.map((activity, index) => (
              <ActivityCard key={activity.id} activity={activity} index={index} />
            ))}
          </Animated.View>
        )}

        {activeTab === 'Friends' && (
          <Animated.View
            entering={FadeInDown.delay(300).duration(600)}
            style={styles.section}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              All Friends
            </Text>
            <Card variant="default" padding="none">
              {friends.map((friend, index) => (
                <TouchableOpacity
                  key={friend.id}
                  style={[
                    styles.friendListItem,
                    index !== friends.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: theme.border,
                    },
                  ]}
                >
                  <Avatar
                    source={friend.avatar}
                    name={friend.name}
                    size="md"
                    showStatus
                    status={friend.isOnline ? 'online' : 'offline'}
                  />
                  <View style={styles.friendListInfo}>
                    <Text style={[styles.friendListName, { color: theme.text }]}>
                      {friend.name}
                    </Text>
                    <Text style={[styles.friendListStatus, { color: theme.textSecondary }]}>
                      {friend.isOnline
                        ? friend.currentTrack
                          ? `Listening to ${friend.currentTrack}`
                          : 'Online'
                        : 'Offline'}
                    </Text>
                  </View>
                  <TouchableOpacity style={styles.messageButton}>
                    <Ionicons name="chatbubble-outline" size={20} color={theme.primary} />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </Card>
          </Animated.View>
        )}

        {activeTab === 'Listening' && (
          <Animated.View
            entering={FadeInDown.delay(300).duration(600)}
            style={styles.section}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Listening Now
            </Text>
            {listeningNow.length > 0 ? (
              listeningNow.map((activity, index) => (
                <ActivityCard key={activity.id} activity={activity} index={index} />
              ))
            ) : (
              <Card variant="default" padding="lg">
                <View style={styles.emptyState}>
                  <Ionicons
                    name="musical-notes-outline"
                    size={48}
                    color={theme.textTertiary}
                  />
                  <Text style={[styles.emptyTitle, { color: theme.text }]}>
                    No one's listening right now
                  </Text>
                  <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                    Check back later to see what your friends are playing
                  </Text>
                </View>
              </Card>
            )}
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 8,
  },
  tabButton: {
    flex: 1,
  },
  activeTab: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  activeTabText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  inactiveTab: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  inactiveTabText: {
    fontWeight: '600',
    fontSize: 14,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  onlineCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  onlineText: {
    fontSize: 13,
  },
  friendsScroll: {
    paddingRight: 20,
  },
  friendCard: {
    alignItems: 'center',
    marginRight: 20,
    width: 80,
  },
  friendName: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  nowListening: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  nowListeningText: {
    fontSize: 10,
    maxWidth: 60,
  },
  friendListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  friendListInfo: {
    flex: 1,
    marginLeft: 12,
  },
  friendListName: {
    fontSize: 15,
    fontWeight: '600',
  },
  friendListStatus: {
    fontSize: 13,
    marginTop: 2,
  },
  messageButton: {
    padding: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
  },
  emptyText: {
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
});