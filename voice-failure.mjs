// The transport wraps a rejected signaling Response as the cause of its error.
export async function voiceFailure(error, hasSavedRequest = false) {
 const cause=error?.cause;
 const response=typeof Response!=='undefined'&&(error instanceof Response?error:cause instanceof Response?cause:null);
 const status=response?.status||error?.status||cause?.status;
 let detail='';
 if(response){
  try{
   const body=await response.clone().json();
   detail=typeof body.info==='string'?body.info:typeof body.error?.message==='string'?body.error.message:'';
  }catch{}
 }
 if(!detail)detail=typeof error?.message==='string'?error.message:typeof error==='string'?error:'Voice connection failed.';
 if(status===410)detail='The previous session has ended. Start a new voice interview.';
 const failure=Error(detail);
 failure.status=status;
 failure.canResume=Boolean(hasSavedRequest&&!(status>=400&&status<500));
 return failure;
}
