// src/screens/HomeScreen.js
import { Avatar, Badge, Card, Icon, SearchBar } from '@rneui/themed';
import { useState } from 'react';
import {
    Dimensions,
    Image,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { quickActions, sportsData } from '../data/mockData';
import { useStore } from '../store/useStore';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
    const [refreshing, setRefreshing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSport, setSelectedSport] = useState('all');
    const [userLocation, setUserLocation] = useState('Mumbai, India');

    const { user, notifications, unreadNotifications, setLanguage, language } = useStore();

    const isHindi = language === 'hi';

    const onRefresh = async () => {
        setRefreshing(true);
        // Simulate API call
        setTimeout(() => setRefreshing(false), 2000);
    };

    const handleQuickAction = (action) => {
        switch (action.id) {
            case 'find_players':
                navigation.navigate('FindPlayers');
                break;
            case 'create_match':
                navigation.navigate('CreateMatch');
                break;
            case 'join_tournament':
                navigation.navigate('Tournaments');
                break;
            case 'nearby_matches':
                navigation.navigate('NearbyMatches');
                break;
        }
    };

    const FeaturedMatchCard = ({ match }) => (
        <TouchableOpacity
            style={styles.featuredCard}
            onPress={() => navigation.navigate('MatchDetails', { match })}
        >
            <Image source={match.image} style={styles.featuredImage} />
            <View style={styles.featuredOverlay}>
                <Badge value={match.sport} status="success" badgeStyle={styles.sportBadge} />
                <Text style={styles.featuredTitle}>{match.title}</Text>
                <View style={styles.matchInfo}>
                    <Icon name="location-on" size={14} color="#fff" />
                    <Text style={styles.matchLocation}>{match.location}</Text>
                    <Icon name="schedule" size={14} color="#fff" style={styles.infoIcon} />
                    <Text style={styles.matchTime}>{match.time}</Text>
                </View>
                <View style={styles.participants}>
                    <Text style={styles.participantText}>
                        {isHindi ? `${match.participants} खिलाड़ी शामिल` : `${match.participants} players joined`}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    const SportCategory = ({ sport }) => (
        <TouchableOpacity
            style={[
                styles.sportCategory,
                selectedSport === sport.id && styles.selectedSport
            ]}
            onPress={() => setSelectedSport(sport.id)}
        >
            <View style={styles.sportIconContainer}>
                <Icon
                    name={sport.icon}
                    type={sport.iconType}
                    size={24}
                    color={selectedSport === sport.id ? '#fff' : '#2E7D32'}
                />
            </View>
            <Text style={[
                styles.sportName,
                selectedSport === sport.id && styles.selectedSportText
            ]}>
                {isHindi ? sport.nameHindi : sport.name}
            </Text>
        </TouchableOpacity>
    );

    const QuickActionButton = ({ action }) => (
        <TouchableOpacity
            style={styles.quickAction}
            onPress={() => handleQuickAction(action)}
        >
            <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                <Icon name={action.icon} type="material" size={24} color="#fff" />
            </View>
            <Text style={styles.actionText}>
                {isHindi ? action.titleHindi : action.title}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>
                        {isHindi ? 'नमस्ते' : 'Hello'}, {user?.name || 'Player'}!
                    </Text>
                    <View style={styles.locationContainer}>
                        <Icon name="location-on" size={16} color="#666" />
                        <Text style={styles.location}>{userLocation}</Text>
                        <Icon name="edit" size={14} color="#666" style={styles.editIcon} />
                    </View>
                </View>
                <View style={styles.headerIcons}>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => navigation.navigate('Notifications')}
                    >
                        <Icon name="notifications" size={24} color="#333" />
                        {unreadNotifications > 0 && (
                            <Badge
                                value={unreadNotifications}
                                status="error"
                                containerStyle={styles.badgeContainer}
                                badgeStyle={styles.badge}
                            />
                        )}
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => navigation.navigate('Profile')}
                    >
                        <Avatar
                            rounded
                            source={{ uri: user?.avatar }}
                            title={user?.name?.charAt(0)}
                            size={40}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
                showsVerticalScrollIndicator={false}
            >
                {/* Search Bar */}
                <SearchBar
                    placeholder={isHindi ? "खिलाड़ी, मैच या टूर्नामेंट खोजें..." : "Search players, matches or tournaments..."}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    platform="default"
                    containerStyle={styles.searchContainer}
                    inputContainerStyle={styles.searchInputContainer}
                    round
                />

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                        {isHindi ? 'त्वरित कार्य' : 'Quick Actions'}
                    </Text>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.quickActionsContainer}
                    >
                        {quickActions.map((action) => (
                            <QuickActionButton key={action.id} action={action} />
                        ))}
                    </ScrollView>
                </View>

                {/* Sport Categories */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                        {isHindi ? 'खेल चुनें' : 'Choose Sport'}
                    </Text>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.sportsContainer}
                    >
                        {sportsData.map((sport) => (
                            <SportCategory key={sport.id} sport={sport} />
                        ))}
                    </ScrollView>
                </View>

                {/* Featured Matches */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>
                            {isHindi ? 'फीचर्ड मैच' : 'Featured Matches'}
                        </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Matches')}>
                            <Text style={styles.seeAllText}>
                                {isHindi ? 'सभी देखें' : 'See All'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.featuredContainer}
                    >
                        {[1, 2, 3].map((item) => (
                            <FeaturedMatchCard
                                key={item}
                                match={{
                                    id: item,
                                    title: isHindi ? 'वीकेंड क्रिकेट मैच' : 'Weekend Cricket Match',
                                    sport: 'Cricket',
                                    location: isHindi ? 'नई दिल्ली' : 'New Delhi',
                                    time: 'Sat, 10:00 AM',
                                    participants: 18,
                                    image: require('../../assets/cricket-match.jpg')
                                }}
                            />
                        ))}
                    </ScrollView>
                </View>

                {/* Nearby Players */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>
                            {isHindi ? 'आस-पास के खिलाड़ी' : 'Nearby Players'}
                        </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('FindPlayers')}>
                            <Text style={styles.seeAllText}>
                                {isHindi ? 'सभी देखें' : 'See All'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.playersContainer}
                    >
                        {[1, 2, 3, 4].map((player) => (
                            <Card key={player} containerStyle={styles.playerCard}>
                                <Avatar
                                    rounded
                                    size={60}
                                    source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }}
                                />
                                <Text style={styles.playerName}>Rahul Sharma</Text>
                                <Text style={styles.playerSport}>Cricket • Football</Text>
                                <View style={styles.ratingContainer}>
                                    <Icon name="star" size={16} color="#FFD700" />
                                    <Text style={styles.rating}>4.8</Text>
                                </View>
                                <Text style={styles.playerDistance}>0.5 km away</Text>
                                <TouchableOpacity style={styles.inviteButton}>
                                    <Text style={styles.inviteButtonText}>
                                        {isHindi ? 'आमंत्रित करें' : 'Invite'}
                                    </Text>
                                </TouchableOpacity>
                            </Card>
                        ))}
                    </ScrollView>
                </View>

                {/* App Tagline */}
                <View style={styles.taglineContainer}>
                    <Text style={styles.tagline}>
                        {isHindi ? 'हर खेल का एक मित्र – खेलमित्र' : 'Har khel ka ek mitra – KhelMitra'}
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#fff',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
    },
    greeting: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    location: {
        fontSize: 14,
        color: '#666',
        marginLeft: 4,
    },
    editIcon: {
        marginLeft: 8,
    },
    headerIcons: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        marginLeft: 15,
        position: 'relative',
    },
    badgeContainer: {
        position: 'absolute',
        top: -5,
        right: -5,
    },
    badge: {
        height: 18,
        minWidth: 18,
        borderRadius: 9,
    },
    searchContainer: {
        backgroundColor: 'transparent',
        borderTopWidth: 0,
        borderBottomWidth: 0,
        paddingHorizontal: 15,
        paddingVertical: 10,
    },
    searchInputContainer: {
        backgroundColor: '#fff',
        borderRadius: 25,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
    },
    section: {
        marginVertical: 8,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    seeAllText: {
        color: '#2E7D32',
        fontWeight: '600',
    },
    quickActionsContainer: {
        paddingHorizontal: 15,
    },
    quickAction: {
        alignItems: 'center',
        marginRight: 20,
        width: 70,
    },
    actionIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    actionText: {
        fontSize: 12,
        textAlign: 'center',
        color: '#333',
        fontWeight: '500',
    },
    sportsContainer: {
        paddingHorizontal: 15,
    },
    sportCategory: {
        alignItems: 'center',
        marginRight: 15,
        padding: 12,
        backgroundColor: '#fff',
        borderRadius: 12,
        minWidth: 80,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
    },
    selectedSport: {
        backgroundColor: '#2E7D32',
    },
    sportIconContainer: {
        marginBottom: 8,
    },
    sportName: {
        fontSize: 12,
        fontWeight: '600',
        color: '#333',
        textAlign: 'center',
    },
    selectedSportText: {
        color: '#fff',
    },
    featuredContainer: {
        paddingHorizontal: 15,
    },
    featuredCard: {
        width: width * 0.8,
        height: 160,
        borderRadius: 12,
        marginRight: 15,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    featuredImage: {
        width: '100%',
        height: '100%',
    },
    featuredOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        padding: 12,
    },
    sportBadge: {
        alignSelf: 'flex-start',
        marginBottom: 8,
    },
    featuredTitle: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    matchInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    matchLocation: {
        color: '#fff',
        fontSize: 12,
        marginLeft: 4,
        marginRight: 12,
    },
    infoIcon: {
        marginLeft: 8,
    },
    matchTime: {
        color: '#fff',
        fontSize: 12,
        marginLeft: 4,
    },
    participants: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    participantText: {
        color: '#fff',
        fontSize: 12,
    },
    playersContainer: {
        paddingHorizontal: 15,
    },
    playerCard: {
        borderRadius: 12,
        padding: 15,
        alignItems: 'center',
        marginRight: 12,
        minWidth: 140,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
    },
    playerName: {
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 8,
        textAlign: 'center',
    },
    playerSport: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
        marginVertical: 4,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 4,
    },
    rating: {
        fontSize: 12,
        fontWeight: '600',
        marginLeft: 4,
    },
    playerDistance: {
        fontSize: 11,
        color: '#2E7D32',
        marginBottom: 8,
    },
    inviteButton: {
        backgroundColor: '#2E7D32',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 15,
    },
    inviteButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    taglineContainer: {
        alignItems: 'center',
        paddingVertical: 30,
        paddingHorizontal: 20,
    },
    tagline: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2E7D32',
        textAlign: 'center',
        fontStyle: 'italic',
    },
});

export default HomeScreen;