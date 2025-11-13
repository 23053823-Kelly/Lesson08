import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const styles = StyleSheet.create({
    boatContainer: {
        backgroundColor:'powderblue',
        borderWidth: 4,
        borderColor: 'black',
        borderRadius: 15,
        padding: 10,
        marginBottom: 20,
        alignItems: 'center',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent:'center',
        marginBottom: 10,
        backgroundColor: 'lightgray',
        borderRadius: 5,
    },
    boatName: {
        fontSize: 26,
        fontWeight: 'bold',
        color: 'steelblue',
        marginLeft: 10,

    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 10,
        color: 'black',
    },
    image: {
        width: 350,
        height: 300,
        borderRadius: 20,
        borderColor:'skyblue',
        borderWidth: 5,
    },
});

const Boat = ({ name, description, icon_name, icon_color, poster }) => {
    return (
        <View style={styles.boatContainer}>
            <View style={styles.headerRow}>
                <FontAwesome6 name={icon_name} size={28} color={icon_color} />
                <Text style={styles.boatName}>{name}</Text>
            </View>
            <Text style={styles.description}>{description}</Text>
            <Image source={poster} style={styles.image} />
        </View>
    );
};

export default Boat;
