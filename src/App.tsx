import React, { useState } from "react";

// Imports shadcn/ui (remarquez les chemins d'accès locaux !)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "./components/ui/switch";
import { Label } from "./components/ui/label";

// AJOUT: Import des icônes de lucide-react
import {
  Barrel,
  Beer,
  BottleWine,
  Wine,
  Grape,
  Hop,
  Coffee,
  GlassWater,
  CupSoda,
  Droplet,
  Package,
  CakeSlice,
  Soup,
  Pizza, // ERREUR CORRIGÉE: 'Cheese' n'existe pas, remplacé par 'Pizza'
  Sandwich,
  UtensilsCrossed,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./components/ui/accordion";

// MODIFIÉ: Ajout de la propriété 'icon'
type Produit = {
  id: number;
  nom: string;
  prix: number;
  category?: string;
  icon: React.ElementType; // Type pour un composant React
};

// MODIFIÉ: Ajout des icônes à chaque objet
const produits: Produit[] = [
  { id: 1, nom: "Bières au fut", prix: 2.5, icon: Barrel },
  {
    id: 4,
    nom: "Bières Légères / Sans Alcool",
    prix: 3.5,
    icon: Beer,
  },
  { id: 5, nom: "Autres Bières", prix: 4, icon: Beer },
  { id: 6, nom: "Grandes Bières", prix: 9, icon: Hop }, // Icône de bouteille
  { id: 7, nom: "Verre de vin", prix: 3, icon: Grape },
  { id: 9, nom: "Bouteille de vin", prix: 12, icon: Wine },
  { id: 10, nom: "Boissons chaudes", prix: 2, icon: Coffee },
  { id: 11, nom: "Limo / Eau pet / Jus", prix: 1.5, icon: GlassWater },
  { id: 12, nom: "Coca", prix: 2, icon: CupSoda },
  { id: 13, nom: "Chips", prix: 1.5, icon: Package },
  { id: 14, nom: "Tarte sucrée", prix: 3.5, icon: CakeSlice },
  { id: 15, nom: "Soupe et pain", prix: 5, icon: Soup },
  { id: 16, nom: "Assiette Apéro", prix: 6, icon: Pizza }, // ERREUR CORRIGÉE
  { id: 17, nom: "Croque (1 pièce)", prix: 5, icon: Sandwich },
  { id: 19, nom: "Croque (2 pièces)", prix: 8, icon: Sandwich },
  { id: 18, nom: "Plat du WE", prix: 12, icon: UtensilsCrossed },
];

// MODIFIÉ: Ajout des icônes à chaque objet
const produitsFull: Produit[] = [
  {
    id: 1,
    nom: "La trappe Puur",
    prix: 2.5,
    icon: Barrel,
    category: "Bières au fût",
  },
  {
    id: 2,
    nom: 'La Bierbeek "Saison"',
    prix: 2.5,
    icon: Barrel,
    category: "Bières au fût",
  },
  {
    id: 3,
    nom: "Placebo (Lupulus)",
    prix: 3.5,
    icon: Beer,
    category: "Bières en bouteille",
  },
  {
    id: 4,
    nom: "Taras Boulba",
    prix: 3.5,
    icon: Beer,
    category: "Bières en bouteille",
  },
  {
    id: 5,
    nom: "Fructus (Lupulus)",
    prix: 3.5,
    icon: Beer,
    category: "Bières en bouteille",
  },
  {
    id: 6,
    nom: "La Tharée Légère",
    prix: 4,
    icon: Beer,
    category: "Bières en bouteille",
  },
  {
    id: 7,
    nom: "Tongerlo Blonde",
    prix: 4,
    icon: Beer,
    category: "Bières en bouteille",
  },
  {
    id: 8,
    nom: "Hopera (Lupulus)",
    prix: 4,
    icon: Beer,
    category: "Bières en bouteille",
  },
  {
    id: 9,
    nom: "Jambe de bois",
    prix: 4,
    icon: Beer,
    category: "Bières en bouteille",
  },
  {
    id: 10,
    nom: "Natte Lore",
    prix: 4,
    icon: Beer,
    category: "Bières en bouteille",
  },
  {
    id: 11,
    nom: "Witkap Pater Brune",
    prix: 4,
    icon: Beer,
    category: "Bières en bouteille",
  },
  {
    id: 12,
    nom: "La Lustrée (Tharée)",
    prix: 9,
    icon: Hop,
    category: "Grandes bouteilles",
  },
  {
    id: 13,
    nom: "La Tharée Triple",
    prix: 9,
    icon: Hop,
    category: "Grandes bouteilles",
  },
  {
    id: 14,
    nom: "Lupulus Blonde",
    prix: 9,
    icon: Hop,
    category: "Grandes bouteilles",
  },
  { id: 15, nom: "Verre de vin blanc", prix: 3, icon: Wine, category: "Vins" },
  { id: 16, nom: "Verre de vin rouge", prix: 3, icon: Wine, category: "Vins" },
  {
    id: 17,
    nom: "Bouteille de blanc",
    prix: 12,
    icon: BottleWine,
    category: "Vins",
  },
  {
    id: 18,
    nom: "Bouteille de rouge",
    prix: 12,
    icon: BottleWine,
    category: "Vins",
  },
  {
    id: 19,
    nom: "Infusion du comédien",
    prix: 2,
    icon: Coffee,
    category: "Boissons chaudes",
  },
  {
    id: 20,
    nom: "Chocolat Chaud",
    prix: 2,
    icon: Coffee,
    category: "Boissons chaudes",
  },
  { id: 21, nom: "Café", prix: 2, icon: Coffee, category: "Boissons chaudes" },
  { id: 22, nom: "Thé", prix: 2, icon: Coffee, category: "Boissons chaudes" },
  {
    id: 23,
    nom: "Limonade maison",
    prix: 1.5,
    icon: GlassWater,
    category: "Softs",
  },
  { id: 24, nom: "Jus", prix: 1.5, icon: CupSoda, category: "Softs" },
  {
    id: 25,
    nom: "Eau pétillante",
    prix: 1.5,
    icon: GlassWater,
    category: "Softs",
  },
  { id: 27, nom: "Coca-Cola", prix: 2, icon: CupSoda, category: "Softs" },
  { id: 28, nom: "Eau plate", prix: 0, icon: Droplet, category: "Softs" },
  {
    id: 29,
    nom: "Chips",
    prix: 1.5,
    icon: Package,
    category: "Petite restauration",
  },
  {
    id: 30,
    nom: "Tarte sucrée",
    prix: 3.5,
    icon: CakeSlice,
    category: "Petite restauration",
  },
  {
    id: 31,
    nom: "Assiette apéro mixte",
    prix: 6,
    icon: Pizza,
    category: "Petite restauration",
  },
  {
    id: 32,
    nom: "Assiette apéro végétarienne",
    prix: 6,
    icon: Pizza,
    category: "Petite restauration",
  },
  {
    id: 33,
    nom: "Soupe et pain",
    prix: 5,
    icon: Soup,
    category: "Petite restauration",
  },
  {
    id: 34,
    nom: "Croque (1 pièce)",
    prix: 5,
    icon: Sandwich,
    category: "Petite restauration",
  },
  {
    id: 35,
    nom: "Croque (2 pièces)",
    prix: 8,
    icon: Sandwich,
    category: "Petite restauration",
  },
  {
    id: 36,
    nom: "Plat du week-end",
    prix: 12,
    icon: UtensilsCrossed,
    category: "Petite restauration",
  },
];

const App: React.FC = () => {
  // AJOUT: État pour suivre quelle liste est active
  const [isFullListActive, setIsFullListActive] = useState(false);

  // const [category, setCategory] = useState<string | null>(null);

  // AJOUT: Détermine la liste active en fonction de l'état
  const activeProduits = isFullListActive ? produitsFull : produits;

  // MODIFIÉ: Initialise les quantités en fonction de la liste active par défaut
  const [quantites, setQuantites] = useState<number[]>(
    Array(activeProduits.length).fill(0)
  );

  // AJOUT: Gestionnaire pour le changement de Switch
  const handleListToggle = (checked: boolean) => {
    setIsFullListActive(checked);
    // Détermine la nouvelle liste
    const newList = checked ? produitsFull : produits;
    // Réinitialise les quantités pour la nouvelle liste afin d'éviter les erreurs d'index
    setQuantites(Array(newList.length).fill(0));
    setValue(""); // Réinitialise également le champ de paiement
  };

  const ajusterQuantite = (index: number, increment: number) => {
    const nouvellesQuantites = [...quantites];
    const nouvelleQuantite = nouvellesQuantites[index] + increment;

    nouvellesQuantites[index] = Math.max(nouvelleQuantite, 0);
    setQuantites(nouvellesQuantites);
  };

  const resetQuantites = () => {
    // MODIFIÉ: Réinitialise les quantités en fonction de la liste actuellement active
    setQuantites(Array(activeProduits.length).fill(0));
    setValue("");
  };

  // MODIFIÉ: Calcule le total en fonction de la liste active
  const total = activeProduits.reduce((somme, produit, index) => {
    const quantite = quantites[index] || 0; // Assure que la quantité existe
    return somme + produit.prix * quantite;
  }, 0);

  const [value, setValue] = useState("");

  const solde = () => {
    const normalizedValue = value.replace(",", ".");
    const numericValue = parseFloat(normalizedValue);
    if (!isNaN(numericValue)) {
      return numericValue - total;
    }
    return -total;
  };

  // Remplacement de <MantineProvider> et <AppShell> par des divs et Tailwind
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Remplacement de AppShell.Header */}
      <header className="sticky top-0 z-50 h-16 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-full max-w-6xl items-center justify-between px-4">
          {/* Remplacement de Group + Text */}
          <h1 className="text-xl font-bold">Au Beau Vignet</h1>
          <div className="flex items-center gap-4">
            {/* MODIFIÉ: Ajout de 'checked' et 'onCheckedChange' */}
            <Switch
              id="liste-complete"
              className="cursor-pointer"
              checked={isFullListActive}
              onCheckedChange={handleListToggle}
            />
            <Label htmlFor="liste-complete" className="cursor-pointer">
              Liste complète
            </Label>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-lg font-semibold">Total: {total.toFixed(2)} €</p>
            {/* Remplacement de Button color='red' 
              'color' (Mantine) devient 'variant' (shadcn)
              'red' devient 'destructive'
            */}
            <Button variant="destructive" onClick={resetQuantites}>
              Reset
            </Button>
          </div>
        </div>
      </header>

      {/* Remplacement de AppShell.Main */}
      <main className="flex-grow container max-w-4xl py-8 px-4">
        <div className="space-y-2">
          {isFullListActive ? (
            <Accordion type="multiple" className="w-full">
              {Object.entries(
                produitsFull.reduce((acc, produit) => {
                  const category = produit.category || "Autre";
                  if (!acc[category]) {
                    acc[category] = [];
                  }
                  acc[category].push(produit);
                  return acc;
                }, {} as Record<string, Produit[]>)
              ).map(([category, products]) => (
                <AccordionItem value={category} key={category}>
                  <AccordionTrigger>{category}</AccordionTrigger>
                  <AccordionContent>
                    {products.map((produit) => {
                      const index = activeProduits.findIndex(
                        (p) => p.id === produit.id
                      );
                      return (
                        <div
                          key={produit.id}
                          className="flex items-center justify-between rounded-lg p-0 hover:bg-muted"
                        >
                          <div className="flex items-center gap-3">
                            <produit.icon className="h-5 w-5 text-muted-foreground" />
                            <p className="text-sm font-medium">{produit.nom}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="w-20 text-right text-sm text-muted-foreground">
                              ({produit.prix.toFixed(1)} €)
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => ajusterQuantite(index, -1)}
                            >
                              -
                            </Button>
                            <span className="w-8 text-center text-lg font-medium">
                              {quantites[index]}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => ajusterQuantite(index, 1)}
                            >
                              +
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            activeProduits.map((produit, index) => (
              <div
                key={produit.id}
                className="flex items-center justify-between rounded-lg p-0 hover:bg-muted"
              >
                <div className="flex items-center gap-3">
                  <produit.icon className="h-5 w-5 text-muted-foreground" />
                  <p className="text-sm font-medium">{produit.nom}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-right text-sm text-muted-foreground">
                    ({produit.prix.toFixed(1)} €)
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => ajusterQuantite(index, -1)}
                  >
                    -
                  </Button>
                  <span className="w-8 text-center text-lg font-medium">
                    {quantites[index]}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => ajusterQuantite(index, 1)}
                  >
                    +
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Remplacement de AppShell.Footer */}
      <footer className="sticky bottom-0 h-16 border-t bg-background">
        <div className="container flex h-full max-w-6xl items-center justify-between px-4">
          {/* Remplacement de Group + Input */}
          <div>
            <Input
              type="number"
              placeholder="Total du compte"
              value={value}
              onChange={(event) => setValue(event.currentTarget.value)}
              className="w-48" // shadcn/ui nécessite souvent de spécifier une largeur
            />
          </div>
          {/* Remplacement de Group + Text
            La logique de couleur est gérée par les classes conditionnelles de Tailwind
          */}
          <div>
            <p
              className={`text-xl font-bold ${
                solde() < 0 ? "text-red-500" : "text-primary"
              }`}
            >
              Solde : {solde().toFixed(2)} €
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
