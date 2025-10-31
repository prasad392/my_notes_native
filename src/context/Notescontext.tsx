import { View, Text } from 'react-native'
import React, { createContext, useContext, useState } from 'react'

type Note ={
    title:string;
    desc:string;
}
type NotesContextType ={
    notes:Note[];
    setNotes: React.Dispatch<React.SetStateAction<Note[]>>
}

const Noteslayout = createContext<NotesContextType | undefined>(undefined);

const Notescontext = ({children}:{children:React.ReactNode}) => {
    const [notes,setNotes] = useState<Note[]>([]);
  return (
    <Noteslayout.Provider value={{notes,setNotes}}>
        {children}
    </Noteslayout.Provider>
  )
}

export default Notescontext


export const useNotes = () => {
  const context = useContext(Noteslayout);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
};
