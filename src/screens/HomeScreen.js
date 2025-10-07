// src/screens/HomeScreen.js
import { Avatar, Badge, Icon, SearchBar } from '@rneui/themed';
import { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Easing,
    Image,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { Chip, FAB, Surface } from 'react-native-paper';
import { quickActions, sportsData } from '../data/mockData';
import { useStore } from '../store/useStore';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
    const [refreshing, setRefreshing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSport, setSelectedSport] = useState('all');
    const [userLocation, setUserLocation] = useState('Mumbai, India');

    const { user, notifications, unreadNotifications, setLanguage, language } = useStore();

    // Animation values
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;
    const scaleAnim = useRef(new Animated.Value(0.9)).current;
    const headerScrollAnim = useRef(new Animated.Value(0)).current;

    const isHindi = language === 'hi';

    useEffect(() => {
        // Start animations when component mounts
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 600,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 700,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            })
        ]).start();
    }, []);

    const onRefresh = async () => {
        setRefreshing(true);
        // Simulate API call
        setTimeout(() => setRefreshing(false), 2000);
    };

    const handleQuickAction = (action) => {
        // Add press animation
        Animated.sequence([
            Animated.timing(scaleAnim, {
                toValue: 0.95,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            })
        ]).start();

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

    const FeaturedMatchCard = ({ match, index }) => {
        const cardScale = useRef(new Animated.Value(0.9)).current;
        const cardOpacity = useRef(new Animated.Value(0)).current;

        useEffect(() => {
            Animated.sequence([
                Animated.delay(index * 200),
                Animated.parallel([
                    Animated.timing(cardScale, {
                        toValue: 1,
                        duration: 500,
                        easing: Easing.out(Easing.cubic),
                        useNativeDriver: true,
                    }),
                    Animated.timing(cardOpacity, {
                        toValue: 1,
                        duration: 500,
                        useNativeDriver: true,
                    })
                ])
            ]).start();
        }, []);

        return (
            <Animated.View 
                style={[
                    styles.featuredCard, 
                    { 
                        transform: [{ scale: cardScale }], 
                        opacity: cardOpacity 
                    }
                ]}
            >
                <Surface style={styles.featuredSurface} elevation={4}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('MatchDetails', { match })}
                        activeOpacity={0.9}
                    >
                        <Image source={match.image} style={styles.featuredImage} />
                        <View style={styles.featuredOverlay}>
                            <View style={styles.featuredHeader}>
                                <Chip 
                                    mode="flat" 
                                    style={styles.sportChip}
                                    textStyle={styles.sportChipText}
                                >
                                    {match.sport}
                                </Chip>
                                <View style={styles.liveIndicator}>
                                    <View style={styles.livePulse} />
                                    <View style={styles.liveDot} />
                                    <Text style={styles.liveText}>LIVE</Text>
                                </View>
                            </View>
                            <Text style={styles.featuredTitle}>{match.title}</Text>
                            <View style={styles.matchInfo}>
                                <Icon name="location-on" size={14} color="#E8F5E8" />
                                <Text style={styles.matchLocation}>{match.location}</Text>
                                <Icon name="schedule" size={14} color="#E8F5E8" style={styles.infoIcon} />
                                <Text style={styles.matchTime}>{match.time}</Text>
                            </View>
                            <View style={styles.participants}>
                                <View style={styles.avatarGroup}>
                                    {[1, 2, 3].map((item) => (
                                        <View key={item} style={[styles.avatar, { marginLeft: item > 0 ? -8 : 0 }]}>
                                            <Avatar
                                                size={24}
                                                rounded
                                                source={{ uri: 'https://randomuser.me/api/portraits/men/' + item + '.jpg' }}
                                            />
                                        </View>
                                    ))}
                                    <View style={[styles.avatar, styles.moreAvatar, { marginLeft: -8 }]}>
                                        <Text style={styles.moreText}>+5</Text>
                                    </View>
                                </View>
                                <Text style={styles.participantText}>
                                    {isHindi ? `${match.participants} खिलाड़ी शामिल` : `${match.participants} players joined`}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.gradientOverlay} />
                    </TouchableOpacity>
                </Surface>
            </Animated.View>
        );
    };

    const SportCategory = ({ sport, index }) => {
        const scaleAnim = useRef(new Animated.Value(0)).current;
        const rotateAnim = useRef(new Animated.Value(0)).current;

        useEffect(() => {
            Animated.sequence([
                Animated.delay(index * 100),
                Animated.parallel([
                    Animated.spring(scaleAnim, {
                        toValue: 1,
                        tension: 100,
                        friction: 7,
                        useNativeDriver: true,
                    }),
                    Animated.timing(rotateAnim, {
                        toValue: 1,
                        duration: 400,
                        useNativeDriver: true,
                    })
                ])
            ]).start();
        }, []);

        const rotate = rotateAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ['0deg', '360deg']
        });

        return (
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <Surface style={styles.sportSurface} elevation={2}>
                    <TouchableOpacity
                        style={[
                            styles.sportCategory,
                            selectedSport === sport.id && styles.selectedSport
                        ]}
                        onPress={() => setSelectedSport(sport.id)}
                        activeOpacity={0.7}
                    >
                        <Animated.View style={[
                            styles.sportIconContainer,
                            selectedSport === sport.id && styles.selectedSportIcon,
                            { transform: [{ rotate }] }
                        ]}>
                            <Icon
                                name={sport.icon}
                                type={sport.iconType}
                                size={24}
                                color={selectedSport === sport.id ? '#fff' : '#2E7D32'}
                            />
                        </Animated.View>
                        <Text style={[
                            styles.sportName,
                            selectedSport === sport.id && styles.selectedSportText
                        ]}>
                            {isHindi ? sport.nameHindi : sport.name}
                        </Text>
                    </TouchableOpacity>
                </Surface>
            </Animated.View>
        );
    };

    const QuickActionButton = ({ action, index }) => {
        const bounceAnim = useRef(new Animated.Value(0)).current;
        const glowAnim = useRef(new Animated.Value(0)).current;

        useEffect(() => {
            Animated.sequence([
                Animated.delay(index * 150),
                Animated.parallel([
                    Animated.spring(bounceAnim, {
                        toValue: 1,
                        tension: 100,
                        friction: 8,
                        useNativeDriver: true,
                    }),
                    Animated.loop(
                        Animated.sequence([
                            Animated.timing(glowAnim, {
                                toValue: 1,
                                duration: 1500,
                                useNativeDriver: true,
                            }),
                            Animated.timing(glowAnim, {
                                toValue: 0,
                                duration: 1500,
                                useNativeDriver: true,
                            })
                        ])
                    )
                ])
            ]).start();
        }, []);

        const bounce = bounceAnim.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, -10, 0]
        });

        const glowOpacity = glowAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0.3, 0.8]
        });

        return (
            <Animated.View style={{ transform: [{ translateY: bounce }] }}>
                {/* <Surface style={styles.actionSurface} elevation={3}> */}
                    <TouchableOpacity
                        style={styles.quickAction}
                        onPress={() => handleQuickAction(action)}
                        activeOpacity={0.8}
                    >
                        <View style={styles.actionIconContainer}>
                            <Animated.View 
                                style={[
                                    styles.actionGlow,
                                    { 
                                        backgroundColor: action.color,
                                        opacity: glowOpacity 
                                    }
                                ]} 
                            />
                            <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                                <Icon name={action.icon} type="material" size={24} color="#fff" />
                            </View>
                        </View>
                        <Text style={styles.actionText}>
                            {isHindi ? action.titleHindi : action.title}
                        </Text>
                    </TouchableOpacity>
                {/* </Surface> */}
                </Animated.View>
        );
    };

    const headerBackground = headerScrollAnim.interpolate({
        inputRange: [0, 100],
        outputRange: ['rgba(255,255,255,0.9)', 'rgba(255,255,255,1)'],
        extrapolate: 'clamp',
    });

    const headerElevation = headerScrollAnim.interpolate({
        inputRange: [0, 100],
        outputRange: [2, 8],
        extrapolate: 'clamp',
    });

    return (
        <View style={styles.container}>
            <Animated.View style={[
                styles.header,
                {
                    backgroundColor: headerBackground,
                    elevation: headerElevation,
                    shadowOpacity: headerScrollAnim.interpolate({
                        inputRange: [0, 100],
                        outputRange: [0.05, 0.2],
                    })
                }
            ]}>
                <View>
                    <Animated.Text style={[
                        styles.greeting,
                        {
                            opacity: fadeAnim,
                            transform: [{ translateY: slideAnim }]
                        }
                    ]}>
                        {isHindi ? 'नमस्ते' : 'Hello'}, {user?.name || 'Player'}! 👋
                    </Animated.Text>
                    <Animated.View
                        style={[
                            styles.locationContainer,
                            {
                                opacity: fadeAnim,
                                transform: [{ translateY: slideAnim }]
                            }
                        ]}
                    >
                        <Icon name="location-on" size={16} color="#2E7D32" />
                        <Text style={styles.location}>{userLocation}</Text>
                        <TouchableOpacity>
                            <Icon name="edit" size={14} color="#666" style={styles.editIcon} />
                        </TouchableOpacity>
                    </Animated.View>
                </View>
                <Animated.View
                    style={[
                        styles.headerIcons,
                        {
                            opacity: fadeAnim,
                            transform: [{ translateY: slideAnim }]
                        }
                    ]}
                >
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => navigation.navigate('Notifications')}
                    >
                        <Surface style={styles.notificationSurface} elevation={2}>
                            <View style={styles.notificationIcon}>
                                <Icon name="notifications" size={22} color="#333" />
                                {unreadNotifications > 0 && (
                                    <Badge
                                        value={unreadNotifications}
                                        status="error"
                                        containerStyle={styles.badgeContainer}
                                        badgeStyle={styles.badge}
                                    />
                                )}
                            </View>
                        </Surface>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => navigation.navigate('Profile')}
                    >
                        <Surface style={styles.avatarSurface} elevation={2}>
                            <View style={styles.avatarContainer}>
                                <Avatar
                                    rounded
                                    source={{ uri: user?.avatar }}
                                    title={user?.name?.charAt(0)}
                                    size={40}
                                />
                                <View style={styles.onlineIndicator} />
                            </View>
                        </Surface>
                    </TouchableOpacity>
                </Animated.View>
            </Animated.View>

            <Animated.ScrollView
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={['#2E7D32']}
                        tintColor="#2E7D32"
                        progressBackgroundColor="#fff"
                    />
                }
                showsVerticalScrollIndicator={false}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: headerScrollAnim } } }],
                    { useNativeDriver: false }
                )}
                scrollEventThrottle={16}
            >
                <View style={styles.content}>
                    {/* Search Bar */}
                    <Animated.View
                        style={[
                            styles.searchSection,
                            {
                                opacity: fadeAnim,
                                transform: [{ scale: scaleAnim }]
                            }
                        ]}
                    >
                        <Surface style={styles.searchSurface} elevation={2}>
                            <SearchBar
                                placeholder={isHindi ? "खिलाड़ी, मैच या टूर्नामेंट खोजें..." : "Search players, matches or tournaments..."}
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                platform="default"
                                containerStyle={styles.searchContainer}
                                inputContainerStyle={styles.searchInputContainer}
                                inputStyle={styles.searchInput}
                                searchIcon={<Icon name="search" size={20} color="#2E7D32" />}
                                clearIcon={<Icon name="clear" size={20} color="#666" />}
                                round
                            />
                        </Surface>
                    </Animated.View>

                    {/* Quick Actions */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>
                            {isHindi ? 'त्वरित कार्य' : 'Quick Actions'}
                        </Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.quickActionsContainer}
                            contentContainerStyle={styles.quickActionsContent}
                        >
                            {quickActions.map((action, index) => (
                                <QuickActionButton key={action.id} action={action} index={index} />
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
                            contentContainerStyle={styles.sportsContent}
                        >
                            {sportsData.map((sport, index) => (
                                <SportCategory key={sport.id} sport={sport} index={index} />
                            ))}
                        </ScrollView>
                    </View>

                    {/* Featured Matches */}
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>
                                {isHindi ? 'फीचर्ड मैच' : 'Featured Matches'}
                            </Text>
                            <TouchableOpacity
                                onPress={() => navigation.navigate('Matches')}
                                style={styles.seeAllButton}
                            >
                                <Text style={styles.seeAllText}>
                                    {isHindi ? 'सभी देखें' : 'See All'}
                                </Text>
                                <Icon name="arrow-forward" size={16} color="#2E7D32" />
                            </TouchableOpacity>
                        </View>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.featuredContainer}
                            contentContainerStyle={styles.featuredContent}
                        >
                            {[1, 2, 3].map((item, index) => (
                                <FeaturedMatchCard
                                    key={item}
                                    match={{
                                        id: item,
                                        title: isHindi ? 'वीकेंड क्रिकेट मैच' : 'Weekend Cricket Match',
                                        sport: 'Cricket',
                                        location: isHindi ? 'नई दिल्ली' : 'New Delhi',
                                        time: 'Sat, 10:00 AM',
                                        participants: 18,
                                        image: require('../../assets/images/cricket-match.jpg')
                                    }}
                                    index={index}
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
                            <TouchableOpacity
                                onPress={() => navigation.navigate('FindPlayers')}
                                style={styles.seeAllButton}
                            >
                                <Text style={styles.seeAllText}>
                                    {isHindi ? 'सभी देखें' : 'See All'}
                                </Text>
                                <Icon name="arrow-forward" size={16} color="#2E7D32" />
                            </TouchableOpacity>
                        </View>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.playersContainer}
                            contentContainerStyle={styles.playersContent}
                        >
                            {[1, 2, 3, 4].map((player, index) => (
                                <Animated.View
                                    key={player}
                                    style={[
                                        styles.playerCardWrapper,
                                        {
                                            opacity: fadeAnim,
                                            transform: [
                                                { translateY: slideAnim },
                                                { scale: scaleAnim }
                                            ]
                                        }
                                    ]}
                                >
                                    <Surface style={styles.playerSurface} elevation={3}>
                                        <View style={styles.playerCard}>
                                            <View style={styles.playerHeader}>
                                                <View style={styles.playerAvatarContainer}>
                                                    <Avatar
                                                        rounded
                                                        size={65}
                                                        source={{ uri: `https://randomuser.me/api/portraits/men/${player}.jpg` }}
                                                    />
                                                    <View style={styles.onlineIndicator} />
                                                </View>
                                                <Chip mode="flat" style={styles.verificationChip} icon="verified">
                                                    Pro
                                                </Chip>
                                            </View>
                                            <Text style={styles.playerName}>Rahul Sharma</Text>
                                            <Text style={styles.playerSport}>Cricket • Football</Text>
                                            <View style={styles.ratingContainer}>
                                                <Icon name="star" size={16} color="#FFB800" />
                                                <Text style={styles.rating}>4.8</Text>
                                                <Text style={styles.ratingCount}>(24)</Text>
                                            </View>
                                            <View style={styles.playerStats}>
                                                <View style={styles.stat}>
                                                    <Text style={styles.statValue}>12</Text>
                                                    <Text style={styles.statLabel}>Matches</Text>
                                                </View>
                                                <View style={styles.statDivider} />
                                                <View style={styles.stat}>
                                                    <Text style={styles.statValue}>8</Text>
                                                    <Text style={styles.statLabel}>Wins</Text>
                                                </View>
                                            </View>
                                            <Text style={styles.playerDistance}>0.5 km away</Text>
                                            <Surface style={styles.inviteSurface} elevation={2}>
                                                <TouchableOpacity style={styles.inviteButton}>
                                                    <Text style={styles.inviteButtonText}>
                                                        {isHindi ? 'आमंत्रित करें' : 'Invite'}
                                                    </Text>
                                                </TouchableOpacity>
                                            </Surface>
                                        </View>
                                    </Surface>
                                </Animated.View>
                            ))}
                        </ScrollView>
                    </View>

                    {/* App Tagline */}
                    <Animated.View 
                        style={[
                            styles.taglineContainer,
                            {
                                opacity: fadeAnim,
                            }
                        ]}
                    >
                        <Surface style={styles.taglineSurface} elevation={1}>
                            <Text style={styles.tagline}>
                                {isHindi ? 'हर खेल का एक मित्र – खेलमित्र' : 'Har khel ka ek mitra – KhelMitra'}
                            </Text>
                        </Surface>
                    </Animated.View>
                </View>
            </Animated.ScrollView>

            {/* Floating Action Button */}
            <FAB
                icon="plus"
                style={styles.fab}
                onPress={() => navigation.navigate('CreateMatch')}
                color="#fff"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,
    },
    content: {
        paddingTop: 100,
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        paddingTop: 45,
        shadowColor: '#2E7D32',
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 8,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    greeting: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 2,
        fontFamily: 'System',
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    location: {
        fontSize: 14,
        color: '#666',
        marginLeft: 4,
        fontWeight: '500',
    },
    editIcon: {
        marginLeft: 8,
    },
    headerIcons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconButton: {
        // marginLeft: 15,
    },
    notificationSurface: {
        borderRadius: 12,
        padding: 8,
    },
    notificationIcon: {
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
    avatarSurface: {
        borderRadius: 20,
        padding: 2,
    },
    avatarContainer: {
        position: 'relative',
    },
    onlineIndicator: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        width: 12,
        height: 12,
        backgroundColor: '#4CAF50',
        borderWidth: 2,
        borderColor: '#fff',
        borderRadius: 6,
    },
    searchSection: {
        paddingTop: 15,
        // paddingHorizontal: 10,
        marginBottom: 5,
    },
    searchSurface: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    searchContainer: {
        backgroundColor: 'transparent',
        borderTopWidth: 0,
        borderBottomWidth: 0,
        paddingHorizontal: 0,
        paddingVertical: 0,
    },
    searchInputContainer: {
        backgroundColor: '#fff',
        borderRadius: 20,
        height: 50,
    },
    searchInput: {
        fontSize: 16,
        color: '#333',
    },
    section: {
        marginVertical: 12,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1A1A1A',
        letterSpacing: -0.5,
        fontFamily: 'System',
    },
    seeAllButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    seeAllText: {
        color: '#2E7D32',
        fontWeight: '600',
        fontSize: 14,
        marginRight: 4,
    },
    quickActionsContainer: {
        paddingLeft: 0,
    },
    quickActionsContent: {
        paddingRight: 0,
    },
    actionSurface: {
        borderRadius: 20,
        marginRight: 15,
        overflow: 'hidden',
    },
    quickAction: {
        alignItems: 'center',
        padding: 12,
        width: 80,
    },
    actionIconContainer: {
        position: 'relative',
        marginBottom: 8,
    },
    actionGlow: {
        position: 'absolute',
        width: 70,
        height: 70,
        borderRadius: 35,
        top: -5,
        left: -5,
    },
    actionIcon: {
        width: 60,
        height: 60,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    actionText: {
        fontSize: 12,
        textAlign: 'center',
        color: '#333',
        fontWeight: '600',
    },
    sportsContainer: {
        paddingLeft: 0,
    },
    sportsContent: {
        paddingRight: 0,
    },
    sportSurface: {
        borderRadius: 16,
        marginRight: 15,
        overflow: 'hidden',
    },
    sportCategory: {
        alignItems: 'center',
        padding: 15,
        minWidth: 85,
    },
    selectedSport: {
        backgroundColor: '#2E7D32',
    },
    sportIconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#F0F7F0',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    selectedSportIcon: {
        backgroundColor: '#1B5E20',
    },
    sportName: {
        fontSize: 12,
        fontWeight: '700',
        color: '#333',
        textAlign: 'center',
    },
    selectedSportText: {
        color: '#fff',
    },
    featuredContainer: {
        paddingLeft: 0,
    },
    featuredContent: {
        paddingRight: 0,
    },
    featuredSurface: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    featuredCard: {
        width: width * 0.75,
        height: 200,
        marginRight: 15,
    },
    featuredImage: {
        width: '100%',
        height: '100%',
    },
    gradientOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'transparent',
        backgroundImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.8) 100%)',
    },
    featuredOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
    },
    featuredHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    sportChip: {
        backgroundColor: '#2E7D32',
        height: 24,
    },
    sportChipText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
    },
    liveIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 59, 48, 0.9)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
        position: 'relative',
    },
    livePulse: {
        position: 'absolute',
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: 'rgba(255,255,255,0.5)',
        top: 4,
        left: 4,
    },
    liveDot: {
        width: 6,
        height: 6,
        backgroundColor: '#fff',
        borderRadius: 3,
        marginRight: 4,
    },
    liveText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    featuredTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    matchInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    matchLocation: {
        color: '#E8F5E8',
        fontSize: 12,
        marginLeft: 4,
        marginRight: 12,
        fontWeight: '500',
    },
    infoIcon: {
        marginLeft: 8,
    },
    matchTime: {
        color: '#E8F5E8',
        fontSize: 12,
        marginLeft: 4,
        fontWeight: '500',
    },
    participants: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    avatarGroup: {
        flexDirection: 'row',
    },
    avatar: {
        borderWidth: 2,
        borderColor: '#fff',
        borderRadius: 12,
    },
    moreAvatar: {
        width: 24,
        height: 24,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#fff',
        borderRadius: 12,
    },
    moreText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    participantText: {
        color: '#E8F5E8',
        fontSize: 12,
        fontWeight: '600',
    },
    playersContainer: {
        paddingLeft: 0,
    },
    playersContent: {
        paddingRight: 0,
    },
    playerCardWrapper: {
        marginRight: 15,
    },
    playerSurface: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    playerCard: {
        padding: 16,
        alignItems: 'center',
        width: 160,
    },
    playerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        width: '100%',
        marginBottom: 8,
    },
    playerAvatarContainer: {
        position: 'relative',
    },
    verificationChip: {
        height: 20,
        backgroundColor: '#4285F4',
    },
    playerName: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 8,
        textAlign: 'center',
        color: '#1A1A1A',
    },
    playerSport: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
        marginVertical: 4,
        fontWeight: '500',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 6,
    },
    rating: {
        fontSize: 14,
        fontWeight: '700',
        marginLeft: 4,
        color: '#1A1A1A',
    },
    ratingCount: {
        fontSize: 12,
        color: '#999',
        marginLeft: 2,
    },
    playerStats: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 8,
        backgroundColor: '#F8F9FA',
        borderRadius: 12,
        padding: 8,
    },
    stat: {
        alignItems: 'center',
        flex: 1,
    },
    statValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#2E7D32',
    },
    statLabel: {
        fontSize: 10,
        color: '#666',
        marginTop: 2,
    },
    statDivider: {
        width: 1,
        height: 20,
        backgroundColor: '#E0E0E0',
    },
    playerDistance: {
        fontSize: 11,
        color: '#2E7D32',
        marginBottom: 12,
        fontWeight: '600',
    },
    inviteSurface: {
        borderRadius: 20,
        overflow: 'hidden',
        width: '100%',
    },
    inviteButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        width: '100%',
        alignItems: 'center',
        backgroundColor: '#2E7D32',
    },
    inviteButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    taglineContainer: {
        alignItems: 'center',
        paddingVertical: 40,
        paddingHorizontal: 20,
        marginTop: 20,
    },
    taglineSurface: {
        borderRadius: 25,
        paddingVertical: 16,
        paddingHorizontal: 24,
        backgroundColor: '#E8F5E8',
    },
    tagline: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2E7D32',
        textAlign: 'center',
        fontStyle: 'italic',
        letterSpacing: 0.5,
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
        backgroundColor: '#2E7D32',
    },
});

export default HomeScreen;