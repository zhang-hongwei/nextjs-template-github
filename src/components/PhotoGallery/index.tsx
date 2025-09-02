import React from 'react';
import { Image } from 'antd';

export interface PhotoGalleryProps {
  images?: string[];
  maxDisplay?: number;
  style?: React.CSSProperties;
  className?: string;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  images = [],
  maxDisplay = 3,
  style = {},
  className = ''
}) => {
  // 如果没有图片，显示占位符
  if (!images || images.length === 0) {
    return (
      <div
        className={className}
        style={{
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '4px',
          ...style
        }}
      >
        <img
          src="/motor-sdk/images/nodata.png"
          alt="暂无图片"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain'
          }}
        />
      </div>
    );
  }

  // 显示的图片数量
  const displayImages = images.slice(0, maxDisplay);
  const remainingCount = images.length - maxDisplay;

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        gap: '4px',
        flexWrap: 'wrap',
        alignItems: 'center',
        ...style
      }}
    >
      {displayImages.map((img, index) => (
        <Image
          key={index}
          src={img}
          width={40}
          height={30}
          style={{
            borderRadius: '4px',
            objectFit: 'cover',
            border: '1px solid #f0f0f0'
          }}
          preview={{
            src: img
          }}
          fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMIAAADDCAYAAADQvc6UAAABRWlDQ1BJQ0MgUHJvZmlsZQAAKJFjYGASSSwoyGFhYGDIzSspCnJ3UoiIjFJgf8LAwSDCIMogwMCcmFxc4BgQ4ANUwgCjUcG3awyMIPqyLsis7PPOq3QdDFcvjV3jOD1boQVTPQrgSkktTgbSf4A4LbmgqISBgTEFyFYuLykAsTuAbJEioKOA7DkgdjqEvQHEToKwj4DVhAQ5A9k3gGyB5IxEoBmML4BsnSQk8XQkNtReEOBxcfXxUQg1Mjc0dyHgXNJBSWpFCYh2zi+oLMpMzyhRcASGUqqCZ16yno6CkYGRAQMDKMwhqj/fAIcloxgHQqxAjIHBEugw5sUIsSQpBobtQPdLciLEVJYzMPBHMDBsayhILEqEO4DxG0txmrERhM29nYGBddr//5/DGRjYNRkY/l7////39v///y4Dmn+LgeHANwDrkl1AuO+pmgAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAAwqADAAQAAAABAAAAwwAAAAD9b/HnAAAHlklEQVR4Ae3dP3Ik1RnG4W+FgYxN4A9gfgECG9vYJvYFcAfcAHeAG8ANcAfc..."
        />
      ))}

      {remainingCount > 0 && (
        <div
          style={{
            width: '40px',
            height: '30px',
            backgroundColor: '#f0f0f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            color: '#666',
            borderRadius: '4px',
            border: '1px solid #e0e0e0'
          }}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
};

export default PhotoGallery;
