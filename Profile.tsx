import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

interface IProfile {
    nama:string;
    umur:number;
}

const Profile = ({nama, umur}: IProfile) => {
    return (
        <View>
            <Text>Halo nama ku, {nama}!</Text>
            <Text>Umur ku, {umur} tahun</Text>
        </View>
    );
};

export default Profile;