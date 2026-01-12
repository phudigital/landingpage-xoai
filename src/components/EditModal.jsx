import React, { useState, useEffect } from 'react';
import { X, Upload, Save } from 'lucide-react';
import pb from '../lib/pocketbase';

const EditModal = ({ isOpen, onClose, data, onSave }) => {
  const [formData, setFormData] = useState({
    hero_title: '',
    hero_description: '',
    price_per_kg: 0,
    cta_link: '',
    is_active: true
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (data) {
      setFormData({
        hero_title: data.hero_title || '',
        hero_description: data.hero_description || '',
        price_per_kg: data.price_per_kg || 0,
        cta_link: data.cta_link || '',
        is_active: data.is_active ?? true
      });
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const formDataToSend = new FormData();
      
      // Add all text fields
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });

      // Add image if selected
      if (imageFile) {
        formDataToSend.append('hero_image', imageFile);
      }

      const updatedRecord = await pb.collection('mango_landing').update(data.id, formDataToSend);
      
      onSave(updatedRecord);
      onClose();
    } catch (err) {
      console.error('Error updating record:', err);
      setError(err.message || 'Có lỗi xảy ra khi cập nhật');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <h3 className="text-2xl font-bold text-leaf-800">Chỉnh Sửa Nội Dung</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Hero Title */}
          <div>
            <label htmlFor="hero_title" className="block text-sm font-semibold text-gray-700 mb-2">
              Tiêu đề chính
            </label>
            <input
              type="text"
              id="hero_title"
              name="hero_title"
              value={formData.hero_title}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent transition-all"
              placeholder="VD: Xoài Cao Lãnh - Ngọt Lịm, Thơm Ngon"
            />
          </div>

          {/* Hero Description */}
          <div>
            <label htmlFor="hero_description" className="block text-sm font-semibold text-gray-700 mb-2">
              Mô tả ngắn
            </label>
            <textarea
              id="hero_description"
              name="hero_description"
              value={formData.hero_description}
              onChange={handleChange}
              required
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent transition-all resize-none"
              placeholder="Mô tả ngắn gọn về sản phẩm..."
            />
          </div>

          {/* Price */}
          <div>
            <label htmlFor="price_per_kg" className="block text-sm font-semibold text-gray-700 mb-2">
              Giá (VNĐ/kg)
            </label>
            <input
              type="number"
              id="price_per_kg"
              name="price_per_kg"
              value={formData.price_per_kg}
              onChange={handleChange}
              required
              min="0"
              step="1000"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent transition-all"
              placeholder="85000"
            />
          </div>

          {/* CTA Link */}
          <div>
            <label htmlFor="cta_link" className="block text-sm font-semibold text-gray-700 mb-2">
              Link đặt hàng (Zalo/Facebook)
            </label>
            <input
              type="url"
              id="cta_link"
              name="cta_link"
              value={formData.cta_link}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent transition-all"
              placeholder="https://zalo.me/your-number"
            />
          </div>

          {/* Hero Image */}
          <div>
            <label htmlFor="hero_image" className="block text-sm font-semibold text-gray-700 mb-2">
              Ảnh banner mới (tùy chọn)
            </label>
            <div className="flex items-center gap-4">
              <label className="flex-1 cursor-pointer">
                <div className="border-2 border-dashed border-gray-300 rounded-lg px-4 py-8 text-center hover:border-leaf-500 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    {imageFile ? imageFile.name : 'Click để chọn ảnh mới'}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    PNG, JPG, WEBP (Max 5MB)
                  </p>
                </div>
                <input
                  type="file"
                  id="hero_image"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Để trống nếu không muốn thay đổi ảnh hiện tại
            </p>
          </div>

          {/* Is Active */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="is_active"
              name="is_active"
              checked={formData.is_active}
              onChange={handleChange}
              className="w-5 h-5 text-leaf-600 border-gray-300 rounded focus:ring-leaf-500"
            />
            <label htmlFor="is_active" className="text-sm font-semibold text-gray-700">
              Hiển thị công khai
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              disabled={loading}
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-leaf-500 to-leaf-600 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Đang lưu...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Lưu Thay Đổi
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
