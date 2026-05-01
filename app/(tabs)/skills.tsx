import React, { useRef, useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SKILLS } from '@/constants/data';

type SkillCategory = typeof SKILLS[0];

function SkillPill({ skill }: { skill: SkillCategory['skills'][0] }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillName}>{skill.name}</Text>
      <Text style={styles.pillDesc}>{skill.description}</Text>
    </View>
  );
}

function CategoryCard({ cat, index }: { cat: SkillCategory; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const rotateAnim = useRef(new Animated.Value(expanded ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, delay: index * 120, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, delay: index * 120, useNativeDriver: true }),
    ]).start();
  }, []);

  const toggleExpand = () => {
    setExpanded((prev) => {
      const next = !prev;
      Animated.timing(rotateAnim, {
        toValue: next ? 1 : 0, duration: 250, useNativeDriver: true,
      }).start();
      return next;
    });
  };

  const rotate = rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });

  return (
    <Animated.View style={[styles.catCard, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
      {/* Card Header — always visible */}
      <TouchableOpacity style={styles.catHeader} onPress={toggleExpand} activeOpacity={0.8}>
        <View style={[styles.catIcon, { backgroundColor: cat.bgColor }]}>
          <Text style={styles.catEmoji}>{cat.emoji}</Text>
        </View>
        <View style={styles.catHeaderText}>
          <Text style={[styles.catTitle, { color: cat.color }]}>{cat.category}</Text>
          <Text style={styles.catDesc} numberOfLines={expanded ? undefined : 1}>{cat.description}</Text>
        </View>
        <Animated.View style={{ transform: [{ rotate }] }}>
          <Ionicons name="chevron-down" size={18} color={COLORS.slate500} />
        </Animated.View>
      </TouchableOpacity>

      {/* Skill Count Row */}
      <View style={styles.catMeta}>
        <View style={[styles.countBadge, { backgroundColor: cat.bgColor, borderColor: cat.color + '40' }]}>
          <Text style={[styles.countText, { color: cat.color }]}>{cat.skills.length} skills</Text>
        </View>
      </View>

      {/* Expanded Skills */}
      {expanded && (
        <View style={styles.skillsGrid}>
          {cat.skills.map((skill, i) => <SkillPill key={i} skill={skill} />)}
        </View>
      )}
    </Animated.View>
  );
}

export default function SkillsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.glow} />
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

          {/* Header */}
          <View style={styles.pageHeader}>
            <Text style={styles.pageTitle}>
              My <Text style={styles.pageTitleAccent}>Skills</Text>
            </Text>
            <View style={styles.underline} />
            <Text style={styles.pageSubtitle}>Technologies & tools I work with</Text>
          </View>

          {/* Summary chips */}
          <View style={styles.summaryRow}>
            {[
              { icon: 'code-slash-outline' as const, label: 'Full Stack' },
              { icon: 'server-outline' as const, label: 'Backend' },
              { icon: 'cloud-outline' as const, label: 'Cloud' },
              { icon: 'color-palette-outline' as const, label: 'UI/UX' },
            ].map((item) => (
              <View key={item.label} style={styles.summaryChip}>
                <Ionicons name={item.icon} size={14} color={COLORS.accent} />
                <Text style={styles.summaryChipText}>{item.label}</Text>
              </View>
            ))}
          </View>

          {/* Category Cards */}
          {SKILLS.map((cat, i) => <CategoryCard key={cat.category} cat={cat} index={i} />)}

          {/* Footer Note */}
          <View style={styles.footerNote}>
            <Ionicons name="information-circle-outline" size={14} color={COLORS.slate500} />
            <Text style={styles.footerNoteText}>Tap a card to expand / collapse skills</Text>
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  glow: {
    position: 'absolute', top: 60, right: -60,
    width: 220, height: 220, borderRadius: 110,
    backgroundColor: 'rgba(254,252,232,0.04)',
  },
  scroll: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 110 },

  pageHeader: { marginBottom: 20 },
  pageTitle: { fontSize: 36, fontWeight: '900', color: COLORS.white, letterSpacing: -0.5 },
  pageTitleAccent: { color: COLORS.accent },
  underline: { width: 48, height: 3, backgroundColor: COLORS.accent, borderRadius: 2, marginTop: 8, marginBottom: 10 },
  pageSubtitle: { fontSize: 14, color: COLORS.slate500 },

  summaryRow: { flexDirection: 'row', gap: 8, marginBottom: 24, flexWrap: 'wrap' },
  summaryChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 7, borderRadius: 100,
    backgroundColor: COLORS.accentDim, borderWidth: 0.5, borderColor: COLORS.accentBorder,
  },
  summaryChipText: { fontSize: 12, color: COLORS.accent, fontWeight: '600' },

  catCard: {
    backgroundColor: COLORS.bgCard, borderRadius: 20,
    borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
    padding: 20, marginBottom: 14,
  },
  catHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 14 },
  catIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  catEmoji: { fontSize: 22 },
  catHeaderText: { flex: 1 },
  catTitle: { fontSize: 16, fontWeight: '800', marginBottom: 3 },
  catDesc: { fontSize: 13, color: COLORS.slate400, lineHeight: 18 },
  catMeta: { flexDirection: 'row', marginTop: 12 },
  countBadge: {
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 100,
    borderWidth: 0.5,
  },
  countText: { fontSize: 11, fontWeight: '700' },

  skillsGrid: { marginTop: 14, gap: 10 },
  pill: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 14, borderWidth: 0.5, borderColor: COLORS.bgCardBorder,
    padding: 14,
  },
  pillName: { fontSize: 14, fontWeight: '700', color: COLORS.white, marginBottom: 3 },
  pillDesc: { fontSize: 12, color: COLORS.slate500, lineHeight: 18 },

  footerNote: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    justifyContent: 'center', marginTop: 8,
  },
  footerNoteText: { fontSize: 12, color: COLORS.slate600 },
});
