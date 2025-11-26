import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { Todo } from "../App";

export default function TodoItem({
  item,
  onPress,
}: {
  item: Todo;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.row}>
      <Text
        style={{
          fontSize: 18,
          textDecorationLine: item.done ? "line-through" : "none",
        }}
      >
        {item.text}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 12,
  },
});
