var wms_layers = [];


        var lyr_ESRI_0 = new ol.layer.Tile({
            'title': 'ESRI',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_ADMINISTRASIDESA_AR_25K_1 = new ol.format.GeoJSON();
var features_ADMINISTRASIDESA_AR_25K_1 = format_ADMINISTRASIDESA_AR_25K_1.readFeatures(json_ADMINISTRASIDESA_AR_25K_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASIDESA_AR_25K_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIDESA_AR_25K_1.addFeatures(features_ADMINISTRASIDESA_AR_25K_1);
var lyr_ADMINISTRASIDESA_AR_25K_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIDESA_AR_25K_1, 
                style: style_ADMINISTRASIDESA_AR_25K_1,
                popuplayertitle: 'ADMINISTRASIDESA_AR_25K',
                interactive: false,
                title: '<img src="styles/legend/ADMINISTRASIDESA_AR_25K_1.png" /> ADMINISTRASIDESA_AR_25K'
            });
var format_BATASKECAMATAN1_2 = new ol.format.GeoJSON();
var features_BATASKECAMATAN1_2 = format_BATASKECAMATAN1_2.readFeatures(json_BATASKECAMATAN1_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASKECAMATAN1_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASKECAMATAN1_2.addFeatures(features_BATASKECAMATAN1_2);
var lyr_BATASKECAMATAN1_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASKECAMATAN1_2, 
                style: style_BATASKECAMATAN1_2,
                popuplayertitle: 'BATAS KECAMATAN 1',
                interactive: false,
                title: '<img src="styles/legend/BATASKECAMATAN1_2.png" /> BATAS KECAMATAN 1'
            });
var format_BATASTAMBAHAN1_3 = new ol.format.GeoJSON();
var features_BATASTAMBAHAN1_3 = format_BATASTAMBAHAN1_3.readFeatures(json_BATASTAMBAHAN1_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASTAMBAHAN1_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASTAMBAHAN1_3.addFeatures(features_BATASTAMBAHAN1_3);
var lyr_BATASTAMBAHAN1_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASTAMBAHAN1_3, 
                style: style_BATASTAMBAHAN1_3,
                popuplayertitle: 'BATAS TAMBAHAN 1',
                interactive: false,
                title: '<img src="styles/legend/BATASTAMBAHAN1_3.png" /> BATAS TAMBAHAN 1'
            });
var format_NAMAKECAMATAN1_4 = new ol.format.GeoJSON();
var features_NAMAKECAMATAN1_4 = format_NAMAKECAMATAN1_4.readFeatures(json_NAMAKECAMATAN1_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NAMAKECAMATAN1_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NAMAKECAMATAN1_4.addFeatures(features_NAMAKECAMATAN1_4);
var lyr_NAMAKECAMATAN1_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NAMAKECAMATAN1_4, 
                style: style_NAMAKECAMATAN1_4,
                popuplayertitle: 'NAMA KECAMATAN 1',
                interactive: false,
                title: '<img src="styles/legend/NAMAKECAMATAN1_4.png" /> NAMA KECAMATAN 1'
            });
var format_koordinatgumukproximaledit1_5 = new ol.format.GeoJSON();
var features_koordinatgumukproximaledit1_5 = format_koordinatgumukproximaledit1_5.readFeatures(json_koordinatgumukproximaledit1_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_koordinatgumukproximaledit1_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_koordinatgumukproximaledit1_5.addFeatures(features_koordinatgumukproximaledit1_5);
var lyr_koordinatgumukproximaledit1_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_koordinatgumukproximaledit1_5, 
                style: style_koordinatgumukproximaledit1_5,
                popuplayertitle: 'koordinat gumuk proximal edit 1',
                interactive: true,
                title: '<img src="styles/legend/koordinatgumukproximaledit1_5.png" /> koordinat gumuk proximal edit 1'
            });
var format_koordinatgumukdistal_6 = new ol.format.GeoJSON();
var features_koordinatgumukdistal_6 = format_koordinatgumukdistal_6.readFeatures(json_koordinatgumukdistal_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_koordinatgumukdistal_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_koordinatgumukdistal_6.addFeatures(features_koordinatgumukdistal_6);
var lyr_koordinatgumukdistal_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_koordinatgumukdistal_6, 
                style: style_koordinatgumukdistal_6,
                popuplayertitle: 'koordinat gumuk distal',
                interactive: true,
                title: '<img src="styles/legend/koordinatgumukdistal_6.png" /> koordinat gumuk distal'
            });

lyr_ESRI_0.setVisible(true);lyr_ADMINISTRASIDESA_AR_25K_1.setVisible(true);lyr_BATASKECAMATAN1_2.setVisible(true);lyr_BATASTAMBAHAN1_3.setVisible(true);lyr_NAMAKECAMATAN1_4.setVisible(true);lyr_koordinatgumukproximaledit1_5.setVisible(true);lyr_koordinatgumukdistal_6.setVisible(true);
var layersList = [lyr_ESRI_0,lyr_ADMINISTRASIDESA_AR_25K_1,lyr_BATASKECAMATAN1_2,lyr_BATASTAMBAHAN1_3,lyr_NAMAKECAMATAN1_4,lyr_koordinatgumukproximaledit1_5,lyr_koordinatgumukdistal_6];
lyr_ADMINISTRASIDESA_AR_25K_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_BATASKECAMATAN1_2.set('fieldAliases', {'fid': 'fid', 'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_BATASTAMBAHAN1_3.set('fieldAliases', {'id': 'id', });
lyr_NAMAKECAMATAN1_4.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_koordinatgumukproximaledit1_5.set('fieldAliases', {'No': 'No', 'x': 'x', 'y': 'y', 'field_4': 'field_4', 'field_5': 'field_5', });
lyr_koordinatgumukdistal_6.set('fieldAliases', {'No.': 'No.', 'Luas (ha)': 'Luas (ha)', 'x': 'x', 'y': 'y', 'field_5': 'field_5', 'field_6': 'field_6', 'field_7': 'field_7', 'field_8': 'field_8', 'field_9': 'field_9', });
lyr_ADMINISTRASIDESA_AR_25K_1.set('fieldImages', {'KDPPUM': '', 'NAMOBJ': '', 'REMARK': '', 'KDPBPS': '', 'FCODE': '', 'LUASWH': '', 'UUPP': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'KDEBPS': '', 'KDEPUM': '', 'KDCBPS': '', 'KDCPUM': '', 'KDBBPS': '', 'KDBPUM': '', 'WADMKD': '', 'WIADKD': '', 'WADMKC': '', 'WIADKC': '', 'WADMKK': '', 'WIADKK': '', 'WADMPR': '', 'WIADPR': '', 'TIPADM': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_BATASKECAMATAN1_2.set('fieldImages', {'fid': '', 'KDPPUM': '', 'NAMOBJ': '', 'REMARK': '', 'KDPBPS': '', 'FCODE': '', 'LUASWH': '', 'UUPP': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'KDEBPS': '', 'KDEPUM': '', 'KDCBPS': '', 'KDCPUM': '', 'KDBBPS': '', 'KDBPUM': '', 'WADMKD': '', 'WIADKD': '', 'WADMKC': '', 'WIADKC': '', 'WADMKK': '', 'WIADKK': '', 'WADMPR': '', 'WIADPR': '', 'TIPADM': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_BATASTAMBAHAN1_3.set('fieldImages', {'id': '', });
lyr_NAMAKECAMATAN1_4.set('fieldImages', {'id': '', 'nama': '', });
lyr_koordinatgumukproximaledit1_5.set('fieldImages', {'No': '', 'x': '', 'y': '', 'field_4': '', 'field_5': '', });
lyr_koordinatgumukdistal_6.set('fieldImages', {'No.': '', 'Luas (ha)': '', 'x': '', 'y': '', 'field_5': '', 'field_6': '', 'field_7': '', 'field_8': '', 'field_9': '', });
lyr_ADMINISTRASIDESA_AR_25K_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_BATASKECAMATAN1_2.set('fieldLabels', {'fid': 'no label', 'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_BATASTAMBAHAN1_3.set('fieldLabels', {'id': 'no label', });
lyr_NAMAKECAMATAN1_4.set('fieldLabels', {'id': 'no label', 'nama': 'inline label - always visible', });
lyr_koordinatgumukproximaledit1_5.set('fieldLabels', {'No': 'inline label - always visible', 'x': 'inline label - always visible', 'y': 'inline label - always visible', 'field_4': 'no label', 'field_5': 'no label', });
lyr_koordinatgumukdistal_6.set('fieldLabels', {'No.': 'inline label - always visible', 'Luas (ha)': 'inline label - always visible', 'x': 'inline label - always visible', 'y': 'inline label - always visible', 'field_5': 'no label', 'field_6': 'no label', 'field_7': 'no label', 'field_8': 'no label', 'field_9': 'no label', });
lyr_koordinatgumukdistal_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});