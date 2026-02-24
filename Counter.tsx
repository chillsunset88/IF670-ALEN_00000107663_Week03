import { Button, Text, View } from "react-native";
import React, { useState} from "react";

interface iCounter{
    onPassValue: (umur: number) => void;
}

const Counter =({
    onPassValue
}: iCounter) => {
    const [count, setCount] = useState(0);
    return <View>
        <Text>{count}</Text>
        <Button title= "Increment" onPress={() => setCount(count+1)}/>
        <Button title= "Decrement" onPress={() => setCount(count-1)}/> 
        <Button title= "Pass Value" onPress={() => onPassValue(count)}/>        
    </View>
};

export default Counter;