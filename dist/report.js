// Bind asynchronous status reads to the selected immutable proposal snapshot.
export async function reportForSnapshot(proposal,readStatuses){
 if(!proposal?.id)throw new Error('No saved proposal selected');
 const snapshot=structuredClone(proposal);
 const statuses=await readStatuses(snapshot.id);
 return {...snapshot,statuses};
}
