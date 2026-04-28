import React, { useState } from "react";
import * as eva from "@eva-design/eva";
import {
  ApplicationProvider,
  Layout,
  Text,
  Button,
  Input,
  Card,
  CheckBox,
  Toggle,
  List,
  ListItem,
  Avatar,
  IconRegistry,
} from "@ui-kitten/components";
import { EvaIconsPack } from "@ui-kitten/eva-icons";
    import { ScrollView, View, StyleSheet } from "react-native";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("React Native");
  const [modalVisible, setModalVisible] = useState(false);
  const [progress, setProgress] = useState(60);

  const students = [
    { id: 1, name: "Ardit", course: "React Native" },
    { id: 2, name: "Sara", course: "JavaScript" },
    { id: 3, name: "Dren", course: "Python" },
  ];

  const renderStudentItem = ({ item }) => (
    <ListItem
      title={item.name}
      description={item.course}
      accessoryLeft={() => (
        <Avatar
          size="medium"
          source={{ uri: `https://i.pravatar.cc/150?img=${item.id}` }}
        />
      )}
    />
  );

  return (
    <>
      {/* FIX për blank screen */}
      <IconRegistry icons={EvaIconsPack} />

      <ApplicationProvider {...eva} theme={darkMode ? eva.dark : eva.light}>
        <Layout style={styles.container}>
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            
            <Text category="h4" style={styles.mainTitle}>
              UI Kitten App
            </Text>

            <Toggle
              checked={darkMode}
              onChange={setDarkMode}
              style={styles.spaceBottom}
            >
              {darkMode ? "Dark Mode" : "Light Mode"}
            </Toggle>

            {/* INPUT */}
            <Card style={styles.card}>
              <Text category="h6">Input</Text>

              <Input
                placeholder="Emri"
                value={name}
                onChangeText={setName}
                style={styles.spaceBottom}
              />

              <Input
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                style={styles.spaceBottom}
              />
            </Card>

            {/* CHECKBOX */}
            <Card style={styles.card}>
              <CheckBox checked={accepted} onChange={setAccepted}>
                Pranoj kushtet
              </CheckBox>
            </Card>

            {/* BUTTONS */}
            <Card style={styles.card}>
              <Text category="h6">Kurse</Text>

              <Button
                style={styles.button}
                onPress={() => setSelectedCourse("React Native")}
              >
                React Native
              </Button>

              <Button
                style={styles.button}
                appearance="outline"
                onPress={() => setSelectedCourse("JavaScript")}
              >
                JavaScript
              </Button>

              <Button
                style={styles.button}
                status="success"
                appearance="outline"
                onPress={() => setSelectedCourse("Python")}
              >
                Python
              </Button>

              <Text>Kursi: {selectedCourse}</Text>
            </Card>

            {/* MODAL */}
            <Card style={styles.card}>
              <Text category="h6">Modal</Text>

              <Button onPress={() => setModalVisible(!modalVisible)}>
                {modalVisible ? "Mbylle" : "Hape"}
              </Button>

              {modalVisible && (
                <View style={styles.modal}>
                  <Text style={styles.spaceBottom}>
                    Ky eshte modal
                  </Text>
                  <Button size="small" onPress={() => setModalVisible(false)}>
                    Mbylle
                  </Button>
                </View>
              )}
            </Card>

            {/* PROGRESS */}
            <Card style={styles.card}>
              <Text category="h6">Progress</Text>

              <Text>{progress}%</Text>

              <View style={styles.progressContainer}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${progress}%` },
                  ]}
                />
              </View>

              <Button
                style={{ marginTop: 10 }}
                onPress={() =>
                  setProgress((p) => (p < 100 ? p + 10 : 100))
                }
              >
                +
              </Button>
            </Card>

            {/* LIST */}
            <Card style={styles.card}>
              <Text category="h6">Studentët</Text>
              <List data={students} renderItem={renderStudentItem} />
            </Card>

            {/* PREVIEW */}
            <Card style={styles.card}>
              <Text category="h6">Preview</Text>

              <Text>Emri: {name || "-"}</Text>
              <Text>Email: {email || "-"}</Text>
              <Text>Kursi: {selectedCourse}</Text>
              <Text>Kushtet: {accepted ? "Po" : "Jo"}</Text>
            </Card>

          </ScrollView>
        </Layout>
      </ApplicationProvider>
    </>
  );
}

/* ===== STYLE ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    padding: 16,
  },
  mainTitle: {
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },
  card: {
    marginBottom: 15,
    borderRadius: 10,
  },
  spaceBottom: {
    marginBottom: 10,
  },
  button: {
    marginBottom: 8,
  },
  modal: {
    marginTop: 10,
    padding: 15,
    backgroundColor: "#333",
    borderRadius: 10,
  },
  progressContainer: {
    height: 10,
    backgroundColor: "#ddd",
    borderRadius: 5,
    marginTop: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "60%",
    backgroundColor: "green",
  },
  });