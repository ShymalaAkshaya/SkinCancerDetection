
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import PredictionStats from "@/components/PredictionStats";

const ModelInfo = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">AI Model Information</h1>
      
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Model Architecture</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium">Base Architecture</h3>
                <p className="text-muted-foreground">
                  EfficientNetB3 with transfer learning from ImageNet weights
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium">Model Framework</h3>
                <p className="text-muted-foreground">TensorFlow 2.12 / Keras</p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium">Layer Structure</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                  <li>Input: 224x224x3 (RGB image)</li>
                  <li>EfficientNetB3 base (weights frozen for initial training)</li>
                  <li>Global Average Pooling</li>
                  <li>Dropout (0.3)</li>
                  <li>Dense (512, ReLU activation)</li>
                  <li>Dropout (0.2)</li>
                  <li>Output: Dense (8, Softmax activation)</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-medium">Training Parameters</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                  <li>Optimizer: Adam (learning rate: 0.0001)</li>
                  <li>Loss Function: Categorical Cross-Entropy</li>
                  <li>Metrics: Accuracy, Precision, Recall, AUC</li>
                  <li>Batch Size: 32</li>
                  <li>Epochs: 50 (with early stopping)</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-medium">Model Code Excerpt (Keras)</h3>
                <pre className="bg-muted p-3 rounded-md text-xs overflow-auto">
{`import tensorflow as tf
from tensorflow.keras.applications import EfficientNetB3
from tensorflow.keras.models import Model
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout

def create_model(input_shape=(224, 224, 3), num_classes=8):
    # Base pre-trained model
    base_model = EfficientNetB3(
        weights='imagenet',
        include_top=False,
        input_shape=input_shape
    )
    
    # Freeze base model layers
    for layer in base_model.layers:
        layer.trainable = False
    
    # Add classification head
    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = Dropout(0.3)(x)
    x = Dense(512, activation='relu')(x)
    x = Dropout(0.2)(x)
    predictions = Dense(num_classes, activation='softmax')(x)
    
    # Create the complete model
    model = Model(inputs=base_model.input, outputs=predictions)
    
    # Compile model
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.0001),
        loss='categorical_crossentropy',
        metrics=['accuracy', tf.keras.metrics.Precision(), 
                tf.keras.metrics.Recall(), tf.keras.metrics.AUC()]
    )
    
    return model`}
                </pre>
              </div>
              
              <div>
                <h3 className="text-lg font-medium">Data Processing Code (Python)</h3>
                <pre className="bg-muted p-3 rounded-md text-xs overflow-auto">
{`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from tensorflow.keras.preprocessing.image import ImageDataGenerator

# Load and preprocess dataset
def prepare_dataset(data_dir, batch_size=32):
    # Data augmentation for training
    train_datagen = ImageDataGenerator(
        rescale=1./255,
        rotation_range=20,
        width_shift_range=0.2,
        height_shift_range=0.2,
        shear_range=0.2,
        zoom_range=0.2,
        horizontal_flip=True,
        fill_mode='nearest',
        validation_split=0.15
    )
    
    # Only rescaling for validation
    valid_datagen = ImageDataGenerator(
        rescale=1./255,
        validation_split=0.15
    )
    
    # Generate training data
    train_generator = train_datagen.flow_from_directory(
        data_dir,
        target_size=(224, 224),
        batch_size=batch_size,
        class_mode='categorical',
        subset='training'
    )
    
    # Generate validation data
    valid_generator = valid_datagen.flow_from_directory(
        data_dir,
        target_size=(224, 224),
        batch_size=batch_size,
        class_mode='categorical',
        subset='validation'
    )
    
    return train_generator, valid_generator

# Analyze class distribution
def analyze_dataset(data_dir):
    df = pd.DataFrame()
    classes = []
    counts = []
    
    for class_name in os.listdir(data_dir):
        class_path = os.path.join(data_dir, class_name)
        if os.path.isdir(class_path):
            count = len(os.listdir(class_path))
            classes.append(class_name)
            counts.append(count)
    
    df['class'] = classes
    df['count'] = counts
    df['percentage'] = df['count'] / df['count'].sum() * 100
    
    plt.figure(figsize=(12, 6))
    sns.barplot(x='class', y='count', data=df)
    plt.title('Class Distribution')
    plt.xticks(rotation=45)
    plt.tight_layout()
    plt.savefig('class_distribution.png')
    
    return df`}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Separator />
        
        <PredictionStats />
      </div>
    </div>
  );
};

export default ModelInfo;
