//  Yohan SENERET - yohan.seneret@edu.devinci.fr
//  Je suis parti du dessin étoile de base et j'ai transformé les pétales en formes plus complexes et colorées.
//  J'ai ajouté plusieurs couches de détails pour enrichir le dessin, en utilisant des couleurs vives et des formes variées.
//  Le résultat est un mandala complexe avec une riche palette de couleurs et de motifs.

function setup() {
    createCanvas(800, 800);
    noLoop();
    angleMode(DEGREES);
    
    // Ajouter les boutons d'export
    createExportButtons();
}

function createExportButtons() {
    // Bouton pour exporter en PNG
    let pngButton = createButton('Export PNG');
    pngButton.position(20, 20);
    pngButton.style('padding', '10px 20px');
    pngButton.style('background-color', '#FF1493');
    pngButton.style('color', 'white');
    pngButton.style('font-size', '14px');
    pngButton.style('border', 'none');
    pngButton.style('border-radius', '5px');
    pngButton.style('cursor', 'pointer');
    pngButton.mousePressed(() => {
        saveCanvas('mandala_courbes_tournantes', 'png');
    });
    
    // Bouton pour exporter en SVG
    let svgButton = createButton('Export SVG');
    svgButton.position(150, 20);
    svgButton.style('padding', '10px 20px');
    svgButton.style('background-color', '#8A2BE2');
    svgButton.style('color', 'white');
    svgButton.style('font-size', '14px');
    svgButton.style('border', 'none');
    svgButton.style('border-radius', '5px');
    svgButton.style('cursor', 'pointer');
    svgButton.mousePressed(() => {
        exportSVG();
    });
}

        function draw() {
            background(15, 5, 25);
            translate(width / 2, height / 2);

            // Couches de pétales externes - grandes formes
            for (let layer = 0; layer < 3; layer++) {
                let numPetals = 12 - layer * 2;
                let size = 180 - layer * 40;
                let rotation = layer * 15;
                
                for (let i = 0; i < numPetals; i++) {
                    push();
                    rotate((360 / numPetals) * i + rotation);
                    
                    // Dégradé de couleurs vives
                    if (layer === 0) {
                        fill(255, 20, 147, 200); // Rose magenta
                        stroke(255, 105, 180);
                    } else if (layer === 1) {
                        fill(138, 43, 226, 180); // Violet
                        stroke(186, 85, 211);
                    } else {
                        fill(0, 191, 255, 160); // Bleu cyan
                        stroke(30, 144, 255);
                    }
                    strokeWeight(2);
                    
                    // Pétale en forme de goutte allongée
                    beginShape();
                    for (let a = 0; a < 180; a += 5) {
                        let r = sin(a) * size;
                        let x = r * cos(a);
                        let y = r * sin(a);
                        vertex(x, y);
                    }
                    endShape(CLOSE);
                    pop();
                }
            }

            // Couche intermédiaire - formes moyennes
            for (let i = 0; i < 24; i++) {
                push();
                rotate((360 / 24) * i);
                translate(120, 0);
                
                let size = 45 + sin(i * 30) * 15;
                
                // Triangles et losanges colorés
                if (i % 2 === 0) {
                    fill(255, 215, 0, 200); // Or
                    stroke(255, 140, 0);
                    strokeWeight(2);
                    triangle(0, -size, -size/2, size/2, size/2, size/2);
                } else {
                    fill(0, 255, 127, 200); // Vert printemps
                    stroke(50, 205, 50);
                    strokeWeight(2);
                    quad(-size/3, 0, 0, -size/2, size/3, 0, 0, size/2);
                }
                pop();
            }

            // Petites formes détaillées autour
            for (let i = 0; i < 48; i++) {
                push();
                rotate((360 / 48) * i);
                translate(90, 0);
                
                let colors = [
                    [255, 0, 255], // Magenta
                    [0, 255, 255], // Cyan
                    [255, 255, 0], // Jaune
                    [255, 69, 0]   // Rouge-orange
                ];
                let col = colors[i % 4];
                fill(col[0], col[1], col[2], 220);
                noStroke();
                
                if (i % 3 === 0) {
                    circle(0, 0, 12);
                } else if (i % 3 === 1) {
                    rect(-6, -6, 12, 12);
                } else {
                    triangle(0, -8, -6, 4, 6, 4);
                }
                pop();
            }

            // Spirales internes
            for (let spiral = 0; spiral < 3; spiral++) {
                push();
                rotate(spiral * 120);
                noFill();
                strokeWeight(3);
                stroke(255, 20 + spiral * 80, 200 - spiral * 60, 180);
                
                beginShape();
                for (let a = 0; a < 720; a += 10) {
                    let r = a / 12;
                    let x = r * cos(a);
                    let y = r * sin(a);
                    vertex(x, y);
                }
                endShape();
                pop();
            }

            // Cœur central complexe
            for (let ring = 0; ring < 5; ring++) {
                let numShapes = 8 + ring * 4;
                let radius = 15 + ring * 12;
                
                for (let i = 0; i < numShapes; i++) {
                    let angle = (360 / numShapes) * i + ring * 10;
                    let x = radius * cos(angle);
                    let y = radius * sin(angle);
                    
                    push();
                    translate(x, y);
                    rotate(angle + 90);
                    
                    if (ring % 2 === 0) {
                        fill(255, 50, 150, 230);
                        stroke(255, 150, 200);
                    } else {
                        fill(100, 50, 255, 230);
                        stroke(150, 100, 255);
                    }
                    strokeWeight(1.5);
                    
                    let s = 8 - ring * 1;
                    if (i % 2 === 0) {
                        ellipse(0, 0, s * 1.5, s);
                    } else {
                        rect(-s/2, -s/2, s, s);
                    }
                    pop();
                }
            }

            // Centre absolu
            fill(255, 255, 255, 250);
            stroke(255, 215, 0);
            strokeWeight(3);
            circle(0, 0, 20);
            
            fill(255, 0, 200);
            noStroke();
            circle(0, 0, 10);
        }

function exportSVG() {
    // Créer un élément SVG
    let svgContent = `<svg width="800" height="800" xmlns="http://www.w3.org/2000/svg">`;
    svgContent += `<rect width="800" height="800" fill="rgb(15, 5, 25)"/>`;
    svgContent += `<g transform="translate(400, 400)">`;
    
    // Ajouter le contenu du dessin en SVG
    // Note: Cette implémentation basique exporte les formes principales
    
    // Couches de pétales externes
    for (let layer = 0; layer < 3; layer++) {
        let numPetals = 12 - layer * 2;
        let size = 180 - layer * 40;
        let rotation = layer * 15;
        
        for (let i = 0; i < numPetals; i++) {
            let angle = (360 / numPetals) * i + rotation;
            let color = layer === 0 ? 'rgb(255, 20, 147)' : (layer === 1 ? 'rgb(138, 43, 226)' : 'rgb(0, 191, 255)');
            svgContent += `<g transform="rotate(${angle})">`;
            
            let pathData = 'M 0 0 ';
            for (let a = 0; a <= 180; a += 5) {
                let r = Math.sin(a * Math.PI / 180) * size;
                let x = r * Math.cos(a * Math.PI / 180);
                let y = r * Math.sin(a * Math.PI / 180);
                if (a === 0) pathData += `L ${x} ${y} `;
                else pathData += `L ${x} ${y} `;
            }
            pathData += 'Z';
            svgContent += `<path d="${pathData}" fill="${color}" stroke="${color}" opacity="0.7"/>`;
            svgContent += `</g>`;
        }
    }
    
    // Formes intermédiaires
    for (let i = 0; i < 24; i++) {
        let angle = (360 / 24) * i;
        let color = i % 2 === 0 ? 'rgb(255, 215, 0)' : 'rgb(0, 255, 127)';
        let size = 45 + Math.sin(i * 30 * Math.PI / 180) * 15;
        
        svgContent += `<g transform="rotate(${angle}) translate(120, 0)">`;
        if (i % 2 === 0) {
            // Triangle
            svgContent += `<polygon points="0,-${size} -${size/2},${size/2} ${size/2},${size/2}" fill="${color}" stroke="${color}"/>`;
        } else {
            // Losange
            svgContent += `<polygon points="-${size/3},0 0,-${size/2} ${size/3},0 0,${size/2}" fill="${color}" stroke="${color}"/>`;
        }
        svgContent += `</g>`;
    }
    
    // Petites formes
    let colors = ['rgb(255, 0, 255)', 'rgb(0, 255, 255)', 'rgb(255, 255, 0)', 'rgb(255, 69, 0)'];
    for (let i = 0; i < 48; i++) {
        let angle = (360 / 48) * i;
        let color = colors[i % 4];
        svgContent += `<g transform="rotate(${angle}) translate(90, 0)">`;
        
        if (i % 3 === 0) {
            svgContent += `<circle cx="0" cy="0" r="6" fill="${color}"/>`;
        } else if (i % 3 === 1) {
            svgContent += `<rect x="-6" y="-6" width="12" height="12" fill="${color}"/>`;
        } else {
            svgContent += `<polygon points="0,-8 -6,4 6,4" fill="${color}"/>`;
        }
        svgContent += `</g>`;
    }
    
    // Spirales
    for (let spiral = 0; spiral < 3; spiral++) {
        svgContent += `<g transform="rotate(${spiral * 120})">`;
        svgContent += `<polyline points="`;
        for (let a = 0; a < 720; a += 10) {
            let r = a / 12;
            let x = r * Math.cos(a * Math.PI / 180);
            let y = r * Math.sin(a * Math.PI / 180);
            svgContent += `${x},${y} `;
        }
        let spiralColor = `rgb(255, ${20 + spiral * 80}, ${200 - spiral * 60})`;
        svgContent += `" fill="none" stroke="${spiralColor}" stroke-width="3"/>`;
        svgContent += `</g>`;
    }
    
    // Centre
    svgContent += `<circle cx="0" cy="0" r="10" fill="rgb(255, 255, 255)"/>`;
    svgContent += `<circle cx="0" cy="0" r="5" fill="rgb(255, 0, 200)"/>`;
    
    svgContent += `</g></svg>`;
    
    // Télécharger le fichier SVG
    let link = document.createElement('a');
    let blob = new Blob([svgContent], { type: 'image/svg+xml' });
    link.href = URL.createObjectURL(blob);
    link.download = 'mandala_courbes_tournantes.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}