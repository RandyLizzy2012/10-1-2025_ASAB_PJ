// // zego.js
// import { ZEGO_CONFIG } from './config';
// import ZegoExpressEngine from 'zego-express-engine-reactnative';
// import ZIM from 'zego-zim-react-native';

// import { Alert } from 'react-native'; // Added for fallback mode

// let zegoExpressEngine = null;
// let zim = null;
// let currentUser = null;
// let callCallbacks = {};
// let currentCall = null;
// let isMuted = false;
// let useFallback = false;

// // Simple fallback implementation for when ZEGO SDKs fail to load
// class FallbackCallManager {
//   constructor() {
//     this.currentUser = null;
//     this.currentCall = null;
//     this.isMuted = false;
//     this.callbacks = {};
//   }

//   async initialize(userId, username) {
//     this.currentUser = { id: userId, username };
//     console.log('Fallback CallManager initialized (ZEGO SDKs not available)');
//     return true;
//   }

//   setCallbacks(callbacks) {
//     this.callbacks = callbacks;
//   }

//   isRealTimeMode() {
//     return false; // Fallback mode is not real-time
//   }

//   isZIMLoggedIn() {
//     return false;
//   }

//   async startCall(targetUserId, callType) {
//     console.log('Fallback: Simulating call to', targetUserId);
//     // Show a more informative message and return true to prevent error
//     Alert.alert(
//       'Call Feature Unavailable', 
//       'ZEGO SDKs are not properly configured. Calling features are currently disabled.\n\nPlease check your ZEGO configuration or contact support.',
//       [{ text: 'OK' }]
//     );
//     return true; // Return true to prevent error message
//   }

//   async acceptCall(roomID, callType) {
//     console.log('Fallback: Simulating call acceptance');
//     Alert.alert(
//       'Call Feature Unavailable', 
//       'ZEGO SDKs are not properly configured. Calling features are currently disabled.',
//       [{ text: 'OK' }]
//     );
//     return true; // Return true to prevent error message
//   }

//   async rejectCall() {
//     console.log('Fallback: Simulating call rejection');
//     return true;
//   }

//   async endCall() {
//     console.log('Fallback: Simulating call end');
//     this.currentCall = null;
//     return true;
//   }

//   async toggleMute() {
//     this.isMuted = !this.isMuted;
//     return this.isMuted;
//   }

//   getCallStatus() {
//     return this.currentCall ? this.currentCall.status : 'idle';
//   }

//   getCurrentCall() {
//     return this.currentCall;
//   }
// }

// // Real-time Call Manager for Android with ZEGO SDKs
// class CallManager {
//   constructor() {
//     this.currentUser = null;
//     this.currentCall = null;
//     this.isMuted = false;
//     this.callbacks = {};
//     this.fallbackManager = new FallbackCallManager();
//   }

//   async initialize(userId, username) {
//     try {
//       this.currentUser = { id: userId, username };
      
//       console.log('Initializing CallManager with user:', userId, username);
      
//       // Check if ZEGO instances are already initialized
//       if (!zegoExpressEngine || !zim) {
//         console.log('ZEGO instances not found, initializing them...');
        
//         // Try to import ZEGO SDKs with proper error handling
//         let ZegoExpressEngine, ZIM;
        
//         try {
//           // Try different import strategies
//           const zegoModule = await import('zego-express-engine-reactnative');
//           console.log('ZEGO module imported:', zegoModule);
//           console.log('ZEGO module keys:', Object.keys(zegoModule));
          
//           // Try different ways to access the ZegoExpressEngine
//           ZegoExpressEngine = zegoModule.default || 
//                              zegoModule.ZegoExpressEngine || 
//                              zegoModule.ZegoExpressEngineReactNative ||
//                              zegoModule;
          
//           const zimModule = await import('zego-zim-react-native');
//           console.log('ZIM module imported:', zimModule);
//           console.log('ZIM module keys:', Object.keys(zimModule));
          
//           // Try different ways to access ZIM
//           ZIM = zimModule.default || 
//                 zimModule.ZIM || 
//                 zimModule.ZIMReactNative ||
//                 zimModule;
          
//           console.log('ZEGO SDKs imported successfully');
//           console.log('ZegoExpressEngine type:', typeof ZegoExpressEngine);
//           console.log('ZIM type:', typeof ZIM);
          
//           // Check if ZegoExpressEngine has createEngine method
//           if (ZegoExpressEngine) {
//             console.log('ZegoExpressEngine methods:', Object.getOwnPropertyNames(ZegoExpressEngine));
//             console.log('ZegoExpressEngine prototype methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(ZegoExpressEngine) || {}));
//           }
          
//         } catch (importError) {
//           console.error('Failed to import ZEGO SDKs:', importError);
//           console.log('⚠️ ZEGO SDKs not available - activating fallback mode');
//           console.log('📱 Calling features will be limited in fallback mode');
//           useFallback = true;
//           return await this.fallbackManager.initialize(userId, username);
//         }
        
//         // Check if the imported modules are valid
//         if (!ZegoExpressEngine) {
//           throw new Error('ZegoExpressEngine not found in imported module');
//         }
        
//         if (typeof ZegoExpressEngine.createEngine !== 'function') {
//           console.log('Available methods on ZegoExpressEngine:', Object.getOwnPropertyNames(ZegoExpressEngine));
//           throw new Error('ZegoExpressEngine.createEngine not found');
//         }
        
//         if (!ZIM) {
//           throw new Error('ZIM not found in imported module');
//         }
        
//         if (typeof ZIM.create !== 'function') {
//           console.log('Available methods on ZIM:', Object.getOwnPropertyNames(ZIM));
//           throw new Error('ZIM.create not found');
//         }
        
//         // Initialize ZEGO Express Engine
//         zegoExpressEngine = ZegoExpressEngine.createEngine(
//           ZEGO_CONFIG.appID,
//           ZEGO_CONFIG.appSign,
//           0
//         );

//         console.log('ZEGO Express Engine initialized successfully');

//         // Initialize ZIM for messaging
//         console.log('Initializing ZIM...');
//         zim = ZIM.create({ appID: ZEGO_CONFIG.appID });

//         console.log('ZIM initialized successfully');
        
//         // Login to ZIM with user info
//         console.log('Logging into ZIM with user:', userId, username);
//         const loginResult = await zim.login({ userID: userId, userName: username });
//         if (loginResult.errorCode === 0) {
//           console.log('ZIM login successful');
//         } else {
//           console.error('ZIM login failed:', loginResult.errorCode);
//           throw new Error(`ZIM login failed: ${loginResult.errorCode}`);
//         }
//       } else {
//         console.log('ZEGO instances already initialized, using existing instances');
//       }

//       // Set up ZIM event listeners
//       this.setupZIMListeners();
      
//       console.log('CallManager initialized successfully for Android');
//       return true;
//     } catch (error) {
//       console.error('Failed to initialize CallManager for Android:', error);
//       console.log('⚠️ ZEGO initialization failed - activating fallback mode');
//       console.log('📱 Calling features will be limited in fallback mode');
//       useFallback = true;
//       return await this.fallbackManager.initialize(userId, username);
//     }
//   }

//   setupZIMListeners() {
//     if (!zim || useFallback) return;

//     try {
//       // Listen for incoming calls
//       zim.on('callInvitationReceived', (callInvitation) => {
//         console.log('Incoming call received:', callInvitation);
//         if (this.callbacks.onCallInvite) {
//           this.callbacks.onCallInvite({
//             roomID: callInvitation.callID,
//             callType: callInvitation.callType === 1 ? 'audio' : 'video',
//             fromUserID: callInvitation.inviter,
//             callID: callInvitation.callID
//           });
//         }
//       });

//       // Listen for call state changes
//       zim.on('callStateChanged', (callState) => {
//         console.log('Call state changed:', callState);
//         if (this.callbacks.onCallStateChange) {
//           this.callbacks.onCallStateChange(callState);
//         }
//       });

//       console.log('ZIM event listeners set up successfully');
//     } catch (error) {
//       console.error('Failed to setup ZIM listeners:', error);
//     }
//   }

//   setCallbacks(callbacks) {
//     this.callbacks = callbacks;
//     if (useFallback) {
//       this.fallbackManager.setCallbacks(callbacks);
//     }
//   }

//   isRealTimeMode() {
//     if (useFallback) {
//       return this.fallbackManager.isRealTimeMode();
//     }
//     return zegoExpressEngine !== null && zim !== null;
//   }

//   isZIMLoggedIn() {
//     if (useFallback) {
//       return this.fallbackManager.isZIMLoggedIn();
//     }
//     return zim && zim.getLoginUserID && zim.getLoginUserID();
//   }

//   async startCall(targetUserId, callType) {
//     if (useFallback) {
//       return await this.fallbackManager.startCall(targetUserId, callType);
//     }

//     try {
//       console.log('Starting call - ZIM status:', !!zim, 'User status:', !!this.currentUser);
//       console.log('Current user:', this.currentUser);
//       console.log('ZIM logged in:', this.isZIMLoggedIn());
      
//       if (!zim || !this.currentUser) {
//         throw new Error('ZIM not initialized or user not set');
//       }
      
//       if (!this.isZIMLoggedIn()) {
//         throw new Error('ZIM not logged in');
//       }

//       const callID = `call_${Date.now()}_${this.currentUser.id}_${targetUserId}`;
      
//       // Create call invitation
//       const callInvitation = {
//         callID: callID,
//         callType: callType === 'audio' ? 1 : 2, // 1 = audio, 2 = video
//         invitees: [targetUserId],
//         extendedData: JSON.stringify({
//           caller: this.currentUser.username,
//           callType: callType
//         })
//       };

//       const result = await zim.callInvite(callInvitation);
      
//       if (result.errorCode === 0) {
//         this.currentCall = {
//           callID: callID,
//           callType: callType,
//           targetUserID: targetUserId,
//           status: 'calling'
//         };
//         return true;
//       } else {
//         throw new Error(`Call invitation failed: ${result.errorCode}`);
//       }
//     } catch (error) {
//       console.error('Failed to start call:', error);
//       return false;
//     }
//   }

//   async acceptCall(roomID, callType) {
//     if (useFallback) {
//       return await this.fallbackManager.acceptCall(roomID, callType);
//     }

//     try {
//       if (!zim || !this.currentUser) {
//         throw new Error('ZIM not initialized or user not set');
//       }

//       // Accept the call invitation
//       const result = await zim.callAccept(roomID);
      
//       if (result.errorCode === 0) {
//         this.currentCall = {
//           callID: roomID,
//           callType: callType,
//           status: 'connected'
//         };

//         // Join the room for media streaming
//         if (zegoExpressEngine) {
//           await this.joinRoom(roomID, callType);
//         }

//         return true;
//       } else {
//         throw new Error(`Call accept failed: ${result.errorCode}`);
//       }
//     } catch (error) {
//       console.error('Failed to accept call:', error);
//       return false;
//     }
//   }

//   async rejectCall() {
//     if (useFallback) {
//       return await this.fallbackManager.rejectCall();
//     }

//     try {
//       if (!zim || !this.currentCall) return;

//       const result = await zim.callReject(this.currentCall.callID);
      
//       if (result.errorCode === 0) {
//         this.currentCall = null;
//         return true;
//       }
//     } catch (error) {
//       console.error('Failed to reject call:', error);
//     }
//     return false;
//   }

//   async endCall() {
//     if (useFallback) {
//       return await this.fallbackManager.endCall();
//     }

//     try {
//       if (!zim || !this.currentCall) return;

//       // End the call
//       const result = await zim.callEnd(this.currentCall.callID);
      
//       if (result.errorCode === 0) {
//         // Leave the room
//         if (zegoExpressEngine) {
//           await this.leaveRoom();
//         }
        
//         this.currentCall = null;
//         return true;
//       }
//     } catch (error) {
//     }
//     return false;
//   }

//   async joinRoom(roomID, callType) {
//     try {
//       if (!zegoExpressEngine) return;

//       console.log('Joining room:', roomID);

//       // Join the room
//       const result = await zegoExpressEngine.joinRoom(roomID, this.currentUser.id, {
//         userUpdate: true
//       });

//       if (result.errorCode === 0) {
//         console.log('Successfully joined room:', roomID);
        
//         // Start publishing local stream
//         if (callType === 'video') {
//           await zegoExpressEngine.startPublishingStream('local_stream');
//           console.log('Started publishing local video stream');
//         }
        
//         // Start playing remote stream
//         await zegoExpressEngine.startPlayingStream('remote_stream');
//         console.log('Started playing remote stream');
//       } else {
//         console.error('Failed to join room:', result.errorCode);
//       }
//     } catch (error) {
//       console.error('Failed to join room:', error);
//     }
//   }

//   async leaveRoom() {
//     try {
//       if (!zegoExpressEngine) return;

//       await zegoExpressEngine.stopPublishingStream();
//       await zegoExpressEngine.stopPlayingStream();
//       await zegoExpressEngine.leaveRoom();
      
//       console.log('Successfully left room');
//     } catch (error) {
//       console.error('Failed to leave room:', error);
//     }
//   }

//   async toggleMute() {
//     if (useFallback) {
//       return await this.fallbackManager.toggleMute();
//     }

//     try {
//       if (!zegoExpressEngine) return false;

//       isMuted = !isMuted;
      
//       if (isMuted) {
//         await zegoExpressEngine.muteAudioPublish();
//       } else {
//         await zegoExpressEngine.unmuteAudioPublish();
//       }
      
//       return isMuted;
//     } catch (error) {
//       console.error('Failed to toggle mute:', error);
//       return false;
//     }
//   }

//   getCallStatus() {
//     if (useFallback) {
//       return this.fallbackManager.getCallStatus();
//     }
//     return this.currentCall ? this.currentCall.status : 'idle';
//   }

//   getCurrentCall() {
//     if (useFallback) {
//       return this.fallbackManager.getCurrentCall();
//     }
//     return this.currentCall;
//   }
// }

// // Create and export the call manager instance
// export const callManager = new CallManager();

// // Initialize ZEGO Cloud for Android
// export const initializeZegoCloud = async () => {
//   try {
//     console.log('Starting ZegoCloud initialization for Android...');
    
//     // Try to import ZEGO SDKs with proper error handling
//     let ZegoExpressEngine, ZIM;
    
//     try {
//       const zegoModule = await import('zego-express-engine-reactnative');
//       console.log('ZEGO module imported:', zegoModule);
//       console.log('ZEGO module keys:', Object.keys(zegoModule));
      
//       // Try different ways to access the ZegoExpressEngine
//       ZegoExpressEngine = zegoModule.default || 
//                          zegoModule.ZegoExpressEngine || 
//                          zegoModule.ZegoExpressEngineReactNative ||
//                          zegoModule;
      
//       const zimModule = await import('zego-zim-react-native');
//       console.log('ZIM module imported:', zimModule);
//       console.log('ZIM module keys:', Object.keys(zimModule));
      
//       // Try different ways to access ZIM
//       ZIM = zimModule.default || 
//             zimModule.ZIM || 
//             zimModule.ZIMReactNative ||
//             zimModule;
      
//       console.log('ZEGO SDKs imported successfully');
//       console.log('ZegoExpressEngine type:', typeof ZegoExpressEngine);
//       console.log('ZIM type:', typeof ZIM);
      
//     } catch (importError) {
//       console.error('Failed to import ZEGO SDKs:', importError);
//       console.log('⚠️ ZEGO SDKs not available - activating fallback mode');
//       console.log('📱 Calling features will be limited in fallback mode');
//       useFallback = true;
//       return true; // Return true to indicate fallback is available
//     }

//     // Check if the imported modules are valid
//     if (!ZegoExpressEngine) {
//       throw new Error('ZegoExpressEngine not found in imported module');
//     }
    
//     if (typeof ZegoExpressEngine.createEngine !== 'function') {
//       console.log('Available methods on ZegoExpressEngine:', Object.getOwnPropertyNames(ZegoExpressEngine));
//       throw new Error('ZegoExpressEngine.createEngine not found');
//     }
    
//     if (!ZIM) {
//       throw new Error('ZIM not found in imported module');
//     }
    
//     if (typeof ZIM.create !== 'function') {
//       console.log('Available methods on ZIM:', Object.getOwnPropertyNames(ZIM));
//       throw new Error('ZIM.create not found');
//     }

//     // Initialize Express Engine
//     zegoExpressEngine = ZegoExpressEngine.createEngine(
//       ZEGO_CONFIG.appID,
//       ZEGO_CONFIG.appSign,
//       0
//     );

//     // Initialize ZIM
//     zim = ZIM.create({ appID: ZEGO_CONFIG.appID });

//     console.log('ZegoCloud initialized successfully for Android');
//     return true;
//   } catch (error) {
//     console.error('Failed to initialize ZegoCloud for Android:', error);
//     console.log('⚠️ ZEGO initialization failed - activating fallback mode');
//     console.log('📱 Calling features will be limited in fallback mode');
//     useFallback = true;
//     return true; // Return true to indicate fallback is available
//   }
// };

// // Getters
// export const getZegoExpressEngine = () => zegoExpressEngine;
// export const getZIM = () => zim;

// // Status checkers
// export const isZegoInitialized = () => {
//   if (useFallback) {
//     return true; // Fallback mode is always "initialized"
//   }
//   return zegoExpressEngine !== null && zim !== null;
// };

// export const getZegoStatus = () => {
//   return {
//     zegoExpressEngine: useFallback ? false : !!zegoExpressEngine,
//     zim: useFallback ? false : !!zim,
//     currentUser: callManager.currentUser,
//     isLoggedIn: useFallback ? false : (callManager.isZIMLoggedIn ? callManager.isZIMLoggedIn() : false),
//     useFallback: useFallback
//   };
// };



import React from "react";
import { SafeAreaView, Button, Alert } from "react-native";
import { ZEGO_CONFIG } from "./config";

// Try to import ZEGO packages with fallback
let ZegoUIKitPrebuiltCall = null;
let ONE_ON_ONE_VIDEO_CALL = null;

try {
  const zegoModule = require("@zegocloud/zego-uikit-prebuilt-call-rn");
  ZegoUIKitPrebuiltCall = zegoModule.ZegoUIKitPrebuiltCall || zegoModule.default;
  ONE_ON_ONE_VIDEO_CALL = zegoModule.ONE_ON_ONE_VIDEO_CALL;
  
  if (!ZegoUIKitPrebuiltCall) {
    console.warn('ZEGO UIKit not properly loaded, falling back to basic functionality');
  }
} catch (error) {
  console.warn('Failed to load ZEGO packages:', error);
  ZegoUIKitPrebuiltCall = null;
  ONE_ON_ONE_VIDEO_CALL = null;
}

// Fallback function when ZEGO is not available
const fallbackCall = () => {
  Alert.alert(
    'Call Feature Unavailable',
    'ZEGO calling features are not currently available. This could be due to:\n\n• ZEGO SDK not properly installed\n• Configuration issues\n• Network connectivity problems\n\nPlease try again later or contact support.',
    [
      { text: 'OK' },
      { text: 'Retry', onPress: () => {
        // Try to reload the ZEGO module
        try {
          const zegoModule = require("@zegocloud/zego-uikit-prebuilt-call-rn");
          ZegoUIKitPrebuiltCall = zegoModule.ZegoUIKitPrebuiltCall || zegoModule.default;
          ONE_ON_ONE_VIDEO_CALL = zegoModule.ONE_ON_ONE_VIDEO_CALL;
          
          if (ZegoUIKitPrebuiltCall) {
            Alert.alert('Success', 'ZEGO SDK loaded successfully. Please try the call again.');
          } else {
            Alert.alert('Still Unavailable', 'ZEGO SDK is still not available. Please check your installation.');
          }
        } catch (reloadError) {
          Alert.alert('Reload Failed', 'Failed to reload ZEGO SDK: ' + reloadError.message);
        }
      }}
    ]
  );
};
 
const appID = ZEGO_CONFIG?.appID; 
const appSign = ZEGO_CONFIG?.appSign;
 
const userID = String(Math.floor(Math.random() * 10000)); // unique user ID
const userName = "user_" + userID;
const callID = "testCallId"; // should be unique for each call
 
export const startCall = () => {
  try {
    // Check if ZEGO packages are available
    if (!ZegoUIKitPrebuiltCall) {
      fallbackCall();
      return;
    }

    // Check if ZEGO_CONFIG is properly loaded
    if (!ZEGO_CONFIG || !ZEGO_CONFIG.appID || !ZEGO_CONFIG.appSign) {
      Alert.alert(
        'Configuration Error',
        'ZEGO configuration is missing or incomplete. Please check your config file.',
        [{ text: 'OK' }]
      );
      return;
    }

    // Validate appID and appSign
    if (!appID || !appSign) {
      Alert.alert(
        'ZEGO Configuration Error',
        'Invalid ZEGO App ID or App Sign. Please check your configuration.',
        [{ text: 'OK' }]
      );
      return;
    }

    console.log('Starting ZEGO call with:', { appID, appSign, userID, userName, callID });

    // Start the call with proper error handling
    ZegoUIKitPrebuiltCall({
      appID,
      appSign,
      userID,
      userName,
      callID,
      config: {
        scenario: {
          mode: ONE_ON_ONE_VIDEO_CALL || 'ONE_ON_ONE_VIDEO_CALL', // fallback if constant not available
        },
      },
    });
  } catch (error) {
    console.error('Error starting ZEGO call:', error);
    
    // Check if it's a 'prefix' property error specifically
    if (error.message && error.message.includes('prefix')) {
      Alert.alert(
        'ZEGO SDK Error',
        'ZEGO SDK encountered an internal error (prefix property). This usually indicates a configuration or compatibility issue.\n\nPlease try:\n• Restarting the app\n• Checking your ZEGO configuration\n• Updating ZEGO SDK packages',
        [{ text: 'OK' }]
      );
    } else {
      Alert.alert(
        'Call Error',
        'Failed to start the call: ' + error.message + '\n\nPlease try again or check your ZEGO configuration.',
        [{ text: 'OK' }]
      );
    }
  }
};
 
