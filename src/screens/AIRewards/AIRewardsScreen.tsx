import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../../utils/theme';
import { AIRewardTask } from '../../types';

const MOCK_TASKS: AIRewardTask[] = [
  { id: '1', type: 'chatbot', title: 'SME Advisory Chat', description: 'Answer questions about running a small business', reward: '25', status: 'available' },
  { id: '2', type: 'data_labeling', title: 'Label Transaction Data', description: 'Categorize financial transactions for AI training', reward: '50', status: 'available' },
  { id: '3', type: 'survey', title: 'Market Research Survey', description: 'Share insights about mobile money usage', reward: '30', status: 'available' },
  { id: '4', type: 'feedback', title: 'App Feedback', description: 'Test new features and provide feedback', reward: '20', status: 'available' },
  { id: '5', type: 'business_insight', title: 'Local Market Insights', description: 'Share pricing info from your area', reward: '40', status: 'available' },
];

interface AIRewardsScreenProps {
  navigation: any;
}

export const AIRewardsScreen: React.FC<AIRewardsScreenProps> = ({ navigation }) => {
  const [tasks, setTasks] = useState<MOCK_TASKS>(MOCK_TASKS);
  const [activeTask, setActiveTask] = useState<AIRewardTask | null>(null);

  const handleCompleteTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'completed' as const } : t)));
    alert('Task completed! Reward earned.');
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'chatbot': return '💬';
      case 'data_labeling': return '🏷️';
      case 'survey': return '📊';
      case 'feedback': return '⭐';
      case 'business_insight': return '💡';
      default: return '📝';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>AI Rewards</Text>
          <Text style={styles.subtitle}>Earn CAFR by contributing to AI development</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>5</Text>
            <Text style={styles.statLabel}>Tasks Available</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>CAFR Earned</Text>
          </Card>
        </View>

        {/* Available Tasks */}
        <Text style={styles.sectionTitle}>Available Tasks</Text>
        {tasks.filter(t => t.status === 'available').map((task) => (
          <Card key={task.id} style={styles.taskCard}>
            <View style={styles.taskHeader}>
              <View style={styles.taskIcon}>
                <Text style={styles.taskIconText}>{getTaskIcon(task.type)}</Text>
              </View>
              <View style={styles.taskInfo}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskDesc}>{task.description}</Text>
              </View>
            </View>
            <View style={styles.taskFooter}>
              <View style={styles.rewardBadge}>
                <Text style={styles.rewardText}>+{task.reward} CAFR</Text>
              </View>
              <Button
                title="Start"
                onPress={() => handleCompleteTask(task.id)}
                size="sm"
              />
            </View>
          </Card>
        ))}

        {/* How it Works */}
        <Text style={styles.sectionTitle}>How It Works</Text>
        <Card style={styles.howCard}>
          <View style={styles.howStep}>
            <View style={styles.stepNumber}><Text style={styles.stepNumberText}>1</Text></View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Choose a Task</Text>
              <Text style={styles.stepDesc}>Browse available AI tasks that match your skills</Text>
            </View>
          </View>
          <View style={styles.howStep}>
            <View style={styles.stepNumber}><Text style={styles.stepNumberText}>2</Text></View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Complete the Task</Text>
              <Text style={styles.stepDesc}>Follow instructions and submit your contribution</Text>
            </View>
          </View>
          <View style={styles.howStep}>
            <View style={styles.stepNumber}><Text style={styles.stepNumberText}>3</Text></View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Earn Rewards</Text>
              <Text style={styles.stepDesc}>Receive CAFR tokens directly to your wallet</Text>
            </View>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.md,
  },
  statValue: {
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
    color: Colors.primary,
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  taskCard: {
    marginBottom: Spacing.md,
  },
  taskHeader: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  taskIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  taskIconText: {
    fontSize: 24,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: 2,
  },
  taskDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rewardBadge: {
    backgroundColor: Colors.primary + '20',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  rewardText: {
    color: Colors.primary,
    fontWeight: FontWeights.bold,
    fontSize: FontSizes.sm,
  },
  howCard: {
    marginBottom: Spacing.lg,
  },
  howStep: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  stepNumberText: {
    color: Colors.text,
    fontWeight: FontWeights.bold,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: 2,
  },
  stepDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
});