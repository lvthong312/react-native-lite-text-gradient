import { Text, View, StyleSheet } from 'react-native';
import { TextGradient } from 'react-native-lite-text-gradient';


export default function App() {
  return (
    <View style={styles.container}>
      <TextGradient
        text="Hello, Gradient!"
        fontSize={40}
        colors={['#FF6B6B', '#FFD93D']}
        locations={[0, 1]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
