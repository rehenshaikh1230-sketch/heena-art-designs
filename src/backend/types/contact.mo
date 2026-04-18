module {
  public type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    message : Text;
    timestamp : Int;
  };

  public type SubmitResult = {
    #ok : Text;
    #err : Text;
  };
};
