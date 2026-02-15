import type { Schema, Struct } from '@strapi/strapi';

export interface ComponentsImage extends Struct.ComponentSchema {
  collectionName: 'components_components_images';
  info: {
    displayName: 'image';
    icon: 'picture';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    image: Schema.Attribute.Media<'images' | 'files'> &
      Schema.Attribute.Required;
  };
}

export interface ComponentsText extends Struct.ComponentSchema {
  collectionName: 'components_components_texts';
  info: {
    displayName: 'text';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.Blocks;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsWideImage extends Struct.ComponentSchema {
  collectionName: 'components_components_wide_images';
  info: {
    displayName: 'wide-image';
    icon: 'picture';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    image: Schema.Attribute.Media<'images' | 'files'> &
      Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'components.image': ComponentsImage;
      'components.text': ComponentsText;
      'components.wide-image': ComponentsWideImage;
    }
  }
}
