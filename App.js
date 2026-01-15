import React,{useState, useEffect} from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image, StyleSheet} from 'react-native';


const App = () => {
    const [myData, setMyData] = useState([]);
    const [originalData, setOriginalData] = useState([]);
//Exercise 1B - useEffect
    useEffect(() => {
        //Add fetch() - Exercise 1A
        const myurl = "https://onlinecardappwebservice-ira5.onrender.com/allcards"
        fetch(myurl)
            .then((response) => {
                return response.json();
            })
            .then((myJson) => {
                setMyData(myJson);
                setOriginalData(myJson);
            });
    }, []);

    const FilterData = (text) => {
        if(text!=='') {
            const myFilteredData = originalData.filter((item) =>
                item.card_name
                    .toLowerCase()
                    .includes(text.toLowerCase())
            );
            setMyData(myFilteredData);
        }
        else{
            setMyData(originalData);
        }
    };

    const renderItem = ({item}) => {
        return (
            <View style = {styles.itemContainer}>
                <Image
                    source={{uri: item.card_pic}}
                    style={styles.cardImage}
                />
                <Text style={{borderWidth:1}}>{item.card_name}</Text>
            </View>
        );
    };


    const styles = StyleSheet.create({
        container: { flex: 1, padding: 12 },
        addButtonContainer: {
            marginHorizontal: 9,
        },
        sectionHeaderContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 8,
            paddingHorizontal: 10,
            borderRadius: 0,
            marginTop: 12,
        },
        sectionHeaderText: {
            fontSize: 18,
            fontWeight: '700',
            marginLeft: 10,
        },
        itemContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 2,
            borderColor: '#000',
            borderRadius: 0,
            padding: 30,
            marginTop: 8,
            backgroundColor: '#c56170',
        },
        nameContainer: {
            flex: 1,
            paddingLeft: 6,
        },
        nameText: {
            fontSize: 14,
            textDecorationColor: 'white',
        },
        cardImage: {
            width: 200,
            height: 300,
            resizeMode: 'contain',
            marginLeft: 1,
        },
        sectionIcon: {
            width: 40,
            height: 40,
            resizeMode: 'contain',
        },
        footerSpacer: { height: 40 },
    });


    return (
        <View style={styles.container}>
            <StatusBar/>
            <Text>Search:</Text>
            <TextInput style={{borderWidth:1}}
                       onChangeText={(text)=>{FilterData(text)}}
            />

            <FlatList
                data={myData}
                renderItem={renderItem}
                keyExtractor={(item, index) => index.toString()}
            />
        </View>
    );
}

export default App;
