import Notescontext from "@/src/context/Notescontext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Notescontext>
      <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name="index" options={{title:'Notes'}}/>
        <Stack.Screen name="task" options={{title:'Task'}}/>
      </Stack>
    </Notescontext>
  )
}
