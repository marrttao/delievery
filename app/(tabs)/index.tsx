import React from "react";

import { LinearGradient } from "expo-linear-gradient";

import { StyleSheet } from "react-native";
import { View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "../components/Colors";
import Header from "../components/Header";
import ItemList from "../components/ItemList";

function HomeScreen()
{
  const [searchValue, setSearchValue] = React.useState("");

  function handleSearch(text: string)
  {
    setSearchValue(text);
  }

  return (
    <LinearGradient colors={[colors.gradientStart, colors.gradientEnd]} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Header onSearch={handleSearch} />
          <ItemList />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create
(
  {
    container:
    {
      flex: 1,
    },
    content:
    {
      flex: 1,
      paddingHorizontal: 16,
    }
  }
);

export default HomeScreen;