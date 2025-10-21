

// import { StyleSheet } from 'react-native';

// export const globalStyles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   loaderContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//   },
//   loadingText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: 'orange',
//     marginTop: 12,
//   },
//   header: {
//     backgroundColor: 'black',
//     paddingVertical: 16,
//     paddingHorizontal: 12,
//   },
//   headerText: {
//     color: 'white',
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginLeft: 8,
//   },
//   searchBarContainer: {
//     padding: 12,
//     backgroundColor: '#f5f5f5',
//   },
//   searchInput: {
//     flex: 1,
//     marginLeft: 8,
//     fontSize: 14,
//     color: '#333',
//   },
//   truckCard: {
//     backgroundColor: 'white',
//     borderRadius: 12,
//     padding: 12,
//     marginBottom: 16,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   truckImage: {
//     width: 96,
//     height: 96,
//     borderRadius: 12,
//   },
//   truckInfo: {
//     flex: 1,
//     marginLeft: 12,
//   },
//   truckName: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#0E3998',
//   },
//   truckPrice: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: 'orange',
//   },
//   truckDetailRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 4,
//   },
//   truckDetailText: {
//     fontSize: 12,
//     color: 'gray',
//     marginLeft: 4,
//   },
//   callButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: 'orange',
//     paddingVertical: 10,
//     borderRadius: 12,
//     marginTop: 8,
//   },
//   callButtonText: {
//     color: 'white',
//     fontWeight: 'bold',
//     marginLeft: 6,
//   },
//   registerButton: {
//     backgroundColor: 'black',
//     paddingVertical: 16,
//     margin: 12,
//     borderRadius: 12,
//     alignItems: 'center',
//   },
//   registerButtonText: {
//     color: 'white',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
//     actionButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: 8,
//     paddingVertical: 6,
//     paddingHorizontal: 10,
//     flex: 1,
//     marginHorizontal: 4,
//   },
//   actionButtonText: {
//     color: 'white',
//     fontSize: 13,
//     fontWeight: '600',
//     marginLeft: 6,
//   },
//   registerButton: {
//   backgroundColor: "#0E3998",
//   paddingVertical: 14,
//   borderRadius: 10,
//   marginTop: 20,
//   flexDirection: "row",
//   justifyContent: "center",
//   alignItems: "center",
// },

// input: {
//   backgroundColor: "white",
//   borderRadius: 10,
//   padding: 14,
//   marginBottom: 12,
//   borderWidth: 1,
//   borderColor: "#E5E7EB",
// },
// imageUpload: {
//   backgroundColor: "#fff",
//   borderWidth: 1,
//   borderColor: "#E5E7EB",
//   borderRadius: 10,
//   padding: 20,
//   marginBottom: 20,
//   alignItems: "center",
//   justifyContent: "center",
// },
// inputRow: {
//   flexDirection: "row",
//   alignItems: "center",
//   backgroundColor: "white",
//   borderRadius: 10,
//   borderWidth: 1,
//   borderColor: "#E5E7EB",
//   padding: 14,
//   marginBottom: 8,
// },


// });




import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  loadingText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'orange',
    marginTop: 12,
  },

  header: {
    backgroundColor: 'black',
    paddingVertical: 16,
    paddingHorizontal: 12,
  },

  headerText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
    marginTop:15,
  },

  searchBarContainer: {
    padding: 12,
    backgroundColor: '#f5f5f5',
  },

  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },

  truckCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },

  truckImage: {
    width: 96,
    height: 96,
    borderRadius: 12,
  },

  truckInfo: {
    flex: 1,
    marginLeft: 12,
  },

  truckName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0E3998',
  },

  truckPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'orange',
  },

  truckDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  truckDetailText: {
    fontSize: 12,
    color: 'gray',
    marginLeft: 4,
  },

  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'orange',
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 8,
  },

  callButtonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 6,
  },

  // ✅ Merged registerButton style
  registerButton: {
    backgroundColor: '#0E3998',
    paddingVertical: 14,
    borderRadius: 10,
    margin: 12,
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  registerButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    flex: 1,
    marginHorizontal: 4,
  },

  actionButtonText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },

  input: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  imageUpload: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    marginBottom: 8,
  },
});
