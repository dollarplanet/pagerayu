// "use client";

// import {BiSearch} from "react-icons/bi";
// import {InvitationCard} from "@/components/invitation-card";
// import {useEffect, useRef, useState} from "react";
// import {getTrashedInvitationByCreator, searchTrashedInvitationByCreator} from "@/repositories/client/invitation-repository";
// import {useUser} from "@/helpers/auth-helper";
// import {AuthError} from "@supabase/supabase-js";
// import {FullScreenMessage} from "@/components/full-screen-message";
// import {Box, Button, Center, Divider, Flex, FormControl, FormErrorMessage, HStack, Input, InputGroup, InputRightElement, useDisclosure, AlertDialog, AlertDialogOverlay, AlertDialogContent, AlertDialogHeader, AlertDialogBody, AlertDialogFooter} from "@chakra-ui/react";
// import {useForm} from "react-hook-form";

// export default function TrashPage() {
//   const recoverDisclosure = useDisclosure();
//   const [invitations, setInvitations] = useState<Awaited<ReturnType<typeof getTrashedInvitationByCreator>>["data"] | null | undefined>(undefined);
//   const start = useRef(0);
//   const user = useUser();
//   const searchForm = useForm();
//   const cancelRef: any = useRef();

//   // get invitations on user state change
//   useEffect(() => {
//     getData();
//   }, [user]);

//   async function getData() {
//     setInvitations(undefined);

//     // return if user not exist yet
//     if(!user || (user instanceof AuthError)) return;

//     // get invitations
//     const {data, error} = await getTrashedInvitationByCreator({
//       creator: user.id,
//       start: start.current,
//       limit: 20,
//     });

//     if(error) {
//       setInvitations(null);
//     } else {
//       setInvitations(data);
//     }
//   }

//   async function searchData(data: any) {
//     if(!user || (user instanceof AuthError)) return;

//     setInvitations(undefined);

//     // return if user not exist yet

//     const query = (data.query ?? "").trim();

//     if(!query || (query == "")) {
//       getData();
//     } else {
//       // get invitations
//       const res = await searchTrashedInvitationByCreator({
//         creator: user.id,
//         start: start.current,
//         limit: 20,
//         search: query,
//       });

//       if(res.error) {
//         setInvitations([]);
//       } else {
//         setInvitations(res.data);
//       }
//     }
//   }

//   function recoverConfirmation() {
//     recoverDisclosure.onOpen();
//   }

//   // render status screen
//   if(invitations === undefined) {
//     return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
//   } else if(invitations === null) {
//     return <FullScreenMessage messageType="warning">Terjadi kesalahan</FullScreenMessage>;
//   }

//   // render actual screen
//   return (
//     <Box marginTop={["52px", "52px", "0px"]} height="100%">

//       {/* Delete Confirmation Dialog */}
//       <AlertDialog
//         onClose={recoverDisclosure.onClose}
//         leastDestructiveRef={cancelRef}
//         isOpen={recoverDisclosure.isOpen}>
//         <AlertDialogOverlay>
//           <AlertDialogContent>
//             <AlertDialogHeader>
//               Pulihkan Undangan
//             </AlertDialogHeader>
//             <AlertDialogBody>
//               Undangan akan dikembalikan ke daftar undangan anda.
//             </AlertDialogBody>
//             <AlertDialogFooter gap="5px">
//               <Button onClick={recoverDisclosure.onClose}>
//                 Batal
//               </Button>
//               <Button colorScheme="red" onClick={recoverDisclosure.onClose}>
//                 Pulihkan
//               </Button>
//             </AlertDialogFooter>
//           </AlertDialogContent>
//         </AlertDialogOverlay>
//       </AlertDialog>

//       {/* Content Body */}
//       <Flex gap="16px">
//         <form style={{flex: 1}} onSubmit={searchForm.handleSubmit(searchData)}>
//           <HStack>
//             <FormControl>
//               <InputGroup maxWidth="md">
//                 <InputRightElement>
//                   <BiSearch />
//                 </InputRightElement>
//                 <Input
//                   type="text"
//                   placeholder="Cari undangan"
//                   {...searchForm.register("query")} />
//               </InputGroup>
//               <FormErrorMessage>{searchForm.formState.errors.query?.message as string | undefined}</FormErrorMessage>
//             </FormControl>

//             <Button type="submit" colorScheme="teal">
//               Cari
//             </Button>
//           </HStack>
//         </form>
//       </Flex>

//       <Divider marginTop="16px" marginBottom="16px" width="100%" />

//       {(invitations.length === 0) &&
//         <Center height="100%" flex="1">
//           <FullScreenMessage messageType="warning">Data tidak ditemukan</FullScreenMessage>
//         </Center>}

//       <Flex gap="5px" direction="column">
//         {invitations && invitations.map(function(value) {
//           return <InvitationCard key={value.url} {...value} onRecover={recoverConfirmation} />;
//         })}
//       </Flex>
//     </Box>
//   );
// }
