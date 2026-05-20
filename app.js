function etudiant(prenom,filiere,age,sexe){
    console.log(prenom +" est dans la filiere "+filiere)
    if(age>=18){
        age = "majeur"
    }
    else if(0<age<18){
        age = "mineur"
    }
    else{
        age ="un mystere"
    }
    if(sexe=="masculin"){
        sujet ="Il"
    }
    else if(sexe=="feminin"){
        sujet="Elle"
    }else{
        sujet="La personne"
    }
        console.log(sujet," est ",age)
}

etudiant("Rwant","INFORMATIQUE",19,"masculin")
etudiant("Andriana","INFORMATIQUE",17,"feminin")
etudiant("Joseph","INFORMATIQUE",17,"annonyme")