import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';



const CATEGORIES = [
  {
    id: 'exercise',
    title: 'Exercise',
    count: 12,
    image:
      '/assets/Group 9.png',
  },
  
  
 
];

const ONGOING_TASKS = [
  {
    id: 'mobile-app',
    title: 'Mobile App Development'
  },
  {
    id: 'web-dev',
    title: 'Web Development'
  },
  {
    id: 'web-dev',
    title: 'Web Development'
  },
  
  
 
];



function CategoryCard({ item }) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.categoryCard}>
      <Text style={styles.categoryTitle}>{item.title}</Text>
      <Text style={styles.categoryCount}>{item.count} Tasks</Text>
      <Image source={{uri:'/assets/Group 9.png'}} style={styles.categoryImage} />
    </TouchableOpacity>
  );
}

function TaskCard({ item }) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.taskCard}>
      <View style={styles.taskHeaderRow}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Feather name="more-horizontal" size={20} color="#8A8480" />
      </View>
      <Text style={styles.taskSubtitle}>{item.subtitle}</Text>
      
        
    </TouchableOpacity>
  );
}



export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Hello , Devs</Text>
            <Text style={styles.subGreeting}>
              {ONGOING_TASKS.length} tasks today
            </Text>
          </View>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={22} color="#B08968" />
          </View>
        </View>

        
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color="#9C9691" />
            <TextInput
              placeholder="Search"
              placeholderTextColor="#9C9691"
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.85}>
            <Feather name="sliders" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
         
        </ScrollView>

   
        <Text style={styles.sectionTitle}>Ongoing Task</Text>
        <View style={styles.tasksList}>
          {ONGOING_TASKS.map((item) => (
            <TaskCard key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


const COLORS = {
  background: '#F5EAE0',
  card: '#FFFFFF',
  accent: '#E85C33',
  textDark: '#1A1A1A',
  textGray: '#8A8480',
  border: '#EDE3D8',
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },

  
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  subGreeting: {
    fontSize: 13,
    color: COLORS.textGray,
    marginTop: 2,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F1DFC9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
    marginRight: 12,
  },
  searchInput: {
    marginLeft: 10,
    fontSize: 15,
    color: COLORS.textDark,
    flex: 1,
  },
  filterButton: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },

  
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 14,
  },

  
  categoriesScroll: {
    paddingRight: 20,
    marginBottom: 24,
  },
  categoryCard: {
    width: 150,
    height: 190,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 16,
    marginRight: 14,
    overflow: 'hidden',
  },
  categoryTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  categoryCount: {
    fontSize: 12,
    color: COLORS.textGray,
    marginTop: 2,
    marginBottom: 8,
  },
  categoryImage: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 110,
    height: 130,
    borderTopLeftRadius: 20,
  },

  tasksList: {
    gap: 14,
  },
  taskCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
  },
  taskHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textDark,
    flexShrink: 1,
    paddingRight: 8,
  },
  taskSubtitle: {
    fontSize: 12,
    color: COLORS.textGray,
    marginTop: 4,
    marginBottom: 12,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F0EAE3',
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.accent,
  },
});