import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';


export default function HomeScreen() {
     return(
      // <SafeAreaView 
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>what time would you {'\n'}like to meditate?
          </Text>
          <Text style={styles.subtitle}>Any time you can choose but we recommend {'\n'}first thing in the morning.
          </Text>
          <View style={styles.pickerContainer}>
            <View style={styles.selectionOverlay} />
            

            <View style={styles.column}>
              <Text style={styles.grayText}>10</Text>
              <Text style={styles.darkText}>11</Text>
              <Text style={styles.grayText}>12</Text>
            </View>

            <View style={styles.column}>
              <Text style={styles.grayText}>29</Text>
              <Text style={styles.darkText}>30</Text>
              <Text style={styles.grayText}>31</Text>
            </View>

            <View style={styles.column}>
              <Text style={styles.grayText}> </Text>
              <Text style={styles.darkText}>AM</Text>
              <Text style={styles.grayText}>PM</Text>
            </View>
</View>
            <Text style={[styles.title, {marginTop : 30}]}>
              Which day would you{'\n'}like to meditate?
            </Text>
             <Text style = {styles.subtitle}>
              Everyday is best, but we recommend picking {'\n'}at least five.
             </Text>

             <View style={styles.daysRow}>
              <View style={styles.darkCircle}><Text style={styles.whiteText}>SU</Text></View>
              <View style={styles.darkCircle}><Text style={styles.whiteText}>M</Text></View>
              <View style={styles.darkCircle}><Text style={styles.whiteText}>T</Text></View>
              <View style = { styles.darkCircle}><Text style={ styles.whiteText}>W</Text></View>
              <View style = {styles.whiteCircle}><Text style={styles.grayText}>TH</Text></View>
            <View style={styles.whiteCircle}><Text style={styles.grayText}>F</Text></View>
        <View style={styles.darkCircle}><Text style={styles.whiteText}>S</Text></View>
             </View>

             <TouchableOpacity style={styles.saveButton}>
              <Text style={styles.saveText}>SAVE</Text>
             </TouchableOpacity>

             <TouchableOpacity style={styles.noThanksBtn}>
              <Text style={styles.noThanksText}>NO THANKS</Text>
             </TouchableOpacity>
          
        </View>
        </View>
      // </SafeAreaView>
     );
    }
    

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },
  content:{
    flex: 1,
    paddingHorizontal: 22, 
    paddingTop: 35,
    maxWidth: 400,
    alignSelf: 'center'

  },
title: { fontSize: 24, fontWeight: '700', color: '#3F414E', lineHeight: 32},
subtitle: { fontSize: 15, color: '#A1A4B2', marginTop: 10, lineHeight: 22},
pickerContainer: {backgroundColor: '#F5F5F9', borderRadius: 20, height: 170, marginTop: 25, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 35},
selectionOverlay: {position: 'absolute', left: 15, right: 15, height: 170, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#E5E5EC'},
column: { flex: 1, alignItems: 'center', justifyContent: 'space-around', height: 140},
darkText: { color: '#3F414E', fontSize: 22, fontWeight: '700' },
grayText: {color: '#A1A4B2', fontSize: 19, fontWeight: '600'},
daysRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 28},
darkCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#3F414E", justifyContent: 'center', alignItems: 'center' },
whiteCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#A1A4B2', justifyContent: 'center', alignItems: 'center'},
whiteText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600', },
grayDayText: { color: '#A1A4B2', fontSize: 13, fontWeight: '600'},
saveButton: { backgroundColor: '#8E97FD', height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginTop: 45},
saveText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600', letterSpacing: 1},
noThanksBtn: { alignItems: 'center', marginTop: 18},
noThanksText: { color: '#3F414E', fontSize: 14, fontWeight: '600', letterSpacing: 0.8},



});