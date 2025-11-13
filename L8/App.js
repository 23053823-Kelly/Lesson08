import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Boat from './Boat.js';

const styles = StyleSheet.create({
    container: {
        marginTop: 40,
        padding: 15,
        backgroundColor: 'steelblue',
    },
    header: {
        fontSize: 35,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        marginBottom: 20,
    },
});

const AllBoats = () => {
    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>Boat For Sale</Text>

            <Boat
                name="Sea Ray 500 Sundancer"
                description="Contoured lines and dramatic styling reveal a refined and powerful presence that will take your breath away."
                icon_name="sailboat"
                icon_color="grey"
                poster={require('./img/sea_ray.jpg')}
            />

            <Boat
                name="Four Winns Horizon 180"
                description="A sporty look and refined details truly set the Horizon 180 above all others."
                icon_name="sailboat"
                icon_color="grey"
                poster={require('./img/four_winns.jpg')}
            />

            <Boat
                name="Flipper 640 ST"
                description="A modern take on the classic, traditional hardtop and perfect for a family picnic."
                icon_name="sailboat"
                icon_color="grey"
                poster={require('./img/flipper.jpg')}
            />

            <Boat
                name="Princess V48"
                description="There is the option for an open design with a full-length cockpit and sunroof, or the enclosed deck saloon model, available with the option of a climate-controlled interior."
                icon_name="sailboat"
                icon_color="grey"
                poster={require('./img/princess.jpg')}
            />

            <Boat
                name="Bayliner 175 Bowrider"
                description="Its outboard power gives you increased cockpit space and quiet, fuel-efficient performance."
                icon_name="sailboat"
                icon_color="grey"
                poster={require('./img/bayliner.jpg')}
            />

            <Boat
                name="Fairline Targa 47"
                description="Stretch out on the large sun bed aft while friends lounge in the generously appointed cockpit."
                icon_name="sailboat"
                icon_color="grey"
                poster={require('./img/fairline.jpg')}
            />
        </ScrollView>
    );
};

export default AllBoats;
